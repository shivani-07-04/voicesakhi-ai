import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type SupportedLanguage = "te" | "hi" | "en";
type ChatRole = "user" | "assistant";

interface HistoryTurn {
  role: ChatRole;
  text: string;
}

const VALID_LANGUAGES = new Set<SupportedLanguage>(["te", "hi", "en"]);
const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_AUDIO_MIMES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/wav",
  "audio/mpeg",
  "audio/mp3",
]);

const MAX_IMAGE_BYTES = 6 * 1024 * 1024;
const MAX_AUDIO_BYTES = 8 * 1024 * 1024;

function getLanguageName(lang: SupportedLanguage): string {
  if (lang === "te") return "Telugu (తెలుగు script)";
  if (lang === "hi") return "Hindi (हिन्दी / Devanagari script)";
  return "English (simple, clear Indian English)";
}

function getGenAI(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("API_KEY_MISSING");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastErr = err;
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? Number((err as { status?: unknown }).status)
          : undefined;
      const isTransient = status === 429 || status === 503 || status === 504;
      if (!isTransient || attempt === retries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastErr;
}

function formatApiError(err: unknown): { status: number; message: string } {
  if (err instanceof Error && err.message === "API_KEY_MISSING") {
    return {
      status: 503,
      message:
        "Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  const rawMsg = err instanceof Error ? err.message : "Unexpected server error";
  const status =
    typeof err === "object" && err !== null && "status" in err
      ? Number((err as { status?: unknown }).status)
      : 500;

  if (status === 400 || rawMsg.includes("API_KEY_INVALID")) {
    return {
      status: 400,
      message: "Invalid request or Gemini API key. Check GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (status === 403 || rawMsg.includes("PERMISSION_DENIED")) {
    return {
      status: 403,
      message: "Permission denied by Gemini API. Verify your GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (status === 429 || rawMsg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "Service is busy right now. Please wait a moment and try again.",
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: "Unable to process your request right now. Please try again.",
  };
}

function cleanBase64(input: string): string {
  const commaIdx = input.indexOf(",");
  const stripped = commaIdx !== -1 ? input.slice(commaIdx + 1) : input;
  return stripped.replace(/\s+/g, "");
}

function estimateDecodedBytes(base64: string): number {
  return Math.floor((base64.length * 3) / 4);
}

function sanitizeLanguage(lang: unknown): SupportedLanguage {
  if (typeof lang === "string" && VALID_LANGUAGES.has(lang as SupportedLanguage)) {
    return lang as SupportedLanguage;
  }
  return "en";
}

function sanitizeHistory(raw: unknown): HistoryTurn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-8)
    .filter(
      (item): item is HistoryTurn =>
        typeof item === "object" &&
        item !== null &&
        ((item as HistoryTurn).role === "user" || (item as HistoryTurn).role === "assistant") &&
        typeof (item as HistoryTurn).text === "string" &&
        (item as HistoryTurn).text.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1500),
    }));
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: "12mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  app.post("/api/ask", async (req: Request, res: Response) => {
    try {
      const { message, language, history, topic } = req.body ?? {};
      if (typeof message !== "string" || message.trim().length === 0) {
        res.status(400).json({ error: "Please enter or speak a farming question." });
        return;
      }

      const trimmedMessage = message.trim().slice(0, 2000);
      const lang = sanitizeLanguage(language);
      const safeHistory = sanitizeHistory(history);
      const topicHint = typeof topic === "string" ? topic.trim().slice(0, 60) : "";

      const ai = getGenAI();
      const targetLanguage = getLanguageName(lang);

      const systemInstruction = `You are VoiceSakhi, a respectful, knowledgeable agricultural voice assistant for Indian farmers.
CRITICAL RULES:
1. Respond STRICTLY in ${targetLanguage}. Do not switch languages unless writing a widely known product/chemical active ingredient in parentheses alongside the local-language explanation.
2. Keep language warm, simple, practical, and easy to follow when read aloud. Aim for 90 to 180 words unless the farmer asks for a detailed step-by-step schedule.
3. Use familiar Indian agricultural units (acre, hectare, grams per litre, ml per 15-litre pump) and recommend checking the exact label instructions or consulting the local Krishi Vigyan Kendra (KVK) / agriculture officer before applying chemical pesticides or high-dose fertilizers.
4. NEVER invent, guess, or fabricate live weather data, rainfall forecasts, temperatures, humidity numbers, or today's mandi/market prices. If asked about weather forecasts or current market prices, state clearly that you do not have live weather or market price access, and direct the farmer to IMD Mausam / Meghdoot app, e-NAM, or the free Kisan Call Centre (1800-180-1551).
5. Format clearly with a direct opening sentence followed by 2-4 short actionable bullet points.`;

      const contents = [
        ...safeHistory.map((turn) => ({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.text }],
        })),
        {
          role: "user",
          parts: [
            {
              text: topicHint
                ? `[Topic focus: ${topicHint}]\n${trimmedMessage}`
                : trimmedMessage,
            },
          ],
        },
      ];

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents,
          config: {
            systemInstruction,
          },
        })
      );

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({ error: "No response received from the assistant. Please try again." });
        return;
      }

      res.json({ answer, language: lang });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/diagnose", async (req: Request, res: Response) => {
    try {
      const { imageBase64, mimeType, language, notes } = req.body ?? {};
      if (typeof imageBase64 !== "string" || imageBase64.length === 0) {
        res.status(400).json({ error: "Please upload or capture a crop photo first." });
        return;
      }
      if (typeof mimeType !== "string" || !ALLOWED_IMAGE_MIMES.has(mimeType)) {
        res.status(400).json({ error: "Supported image formats are JPG, PNG, and WebP." });
        return;
      }

      const cleanedBase64 = cleanBase64(imageBase64);
      if (!/^[A-Za-z0-9+/=]+$/.test(cleanedBase64)) {
        res.status(400).json({ error: "Invalid image data." });
        return;
      }
      if (estimateDecodedBytes(cleanedBase64) > MAX_IMAGE_BYTES) {
        res.status(400).json({ error: "Image is too large. Please upload a photo under 6 MB." });
        return;
      }

      const lang = sanitizeLanguage(language);
      const targetLanguage = getLanguageName(lang);
      const safeNotes = typeof notes === "string" ? notes.trim().slice(0, 500) : "";

      const ai = getGenAI();

      const systemInstruction = `You are VoiceSakhi, an agricultural crop health assistant helping Indian farmers inspect crop photos.
CRITICAL SAFETY & TRUTHFULNESS RULES:
1. Respond STRICTLY in ${targetLanguage}.
2. NEVER claim a photo-based diagnosis is 100% certain. Always phrase potential causes carefully (e.g., "possible fungal leaf spot", "could indicate nutrient stress or pest damage").
3. If the photo does NOT clearly show a plant, leaf, crop, stem, soil, or agricultural symptom (or is too blurry/dark), set isPlantImage to false and ask politely for a clearer daylight close-up of the affected leaf or plant part.
4. NEVER invent weather conditions or claim certainty about unseen field conditions.
5. Emphasize safe first steps (inspecting underside of leaves, removing heavily infected leaves, spacing/drainage, avoiding indiscriminate spraying) and advise confirming with a local Krishi Vigyan Kendra (KVK) or agricultural extension officer before applying chemical pesticides.`;

      const promptText = safeNotes
        ? `Examine this crop photograph carefully. Farmer's note: "${safeNotes}". Provide careful, non-certain visual observations and safe guidance in ${targetLanguage}.`
        : `Examine this crop photograph carefully. Provide careful, non-certain visual observations and safe guidance in ${targetLanguage}.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType,
                  data: cleanedBase64,
                },
              },
              { text: promptText },
            ],
          },
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                isPlantImage: {
                  type: Type.BOOLEAN,
                  description: "True if the photo visibly shows a crop, plant, leaf, stem, or fruit.",
                },
                cropGuess: {
                  type: Type.STRING,
                  description: "Cautious identification of the crop or plant part shown, in the target language.",
                },
                observations: {
                  type: Type.STRING,
                  description: "Clear description of visible symptoms on the plant in simple farmer-friendly language.",
                },
                possibleCauses: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "2 to 3 possible causes (diseases, pests, or nutrient issues) framed as possibilities, never certainties.",
                },
                uncertaintyNote: {
                  type: Type.STRING,
                  description: "Clear notice that a photograph cannot give a certain diagnosis and advising KVK / agriculture officer verification.",
                },
                immediateSteps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "3 to 4 safe, practical management steps the farmer can take right away.",
                },
                summaryForSpeech: {
                  type: Type.STRING,
                  description: "A warm 2 to 3 sentence summary in the target language suitable for reading aloud.",
                },
              },
              required: [
                "isPlantImage",
                "cropGuess",
                "observations",
                "possibleCauses",
                "uncertaintyNote",
                "immediateSteps",
                "summaryForSpeech",
              ],
            },
          },
        })
      );

      const rawJson = response.text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: "Could not analyze the crop photo. Please try again." });
        return;
      }

      const analysis = JSON.parse(rawJson);
      res.json({ analysis, language: lang });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/transcribe", async (req: Request, res: Response) => {
    try {
      const { audioBase64, mimeType, language } = req.body ?? {};
      if (typeof audioBase64 !== "string" || audioBase64.length === 0) {
        res.status(400).json({ error: "Audio recording is empty." });
        return;
      }

      const normalizedMime =
        typeof mimeType === "string" ? mimeType.split(";")[0].trim().toLowerCase() : "audio/webm";
      if (!ALLOWED_AUDIO_MIMES.has(normalizedMime)) {
        res.status(400).json({ error: "Unsupported audio format." });
        return;
      }

      const cleanedBase64 = cleanBase64(audioBase64);
      if (!/^[A-Za-z0-9+/=]+$/.test(cleanedBase64)) {
        res.status(400).json({ error: "Invalid audio data." });
        return;
      }
      if (estimateDecodedBytes(cleanedBase64) > MAX_AUDIO_BYTES) {
        res.status(400).json({ error: "Audio clip is too long. Please keep recordings under 1 minute." });
        return;
      }

      const lang = sanitizeLanguage(language);
      const targetLanguage = getLanguageName(lang);
      const ai = getGenAI();

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-3.5-transcribe",
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: normalizedMime,
                  data: cleanedBase64,
                },
              },
              {
                text: `Transcribe this farmer's spoken question accurately into ${targetLanguage}. Output ONLY the transcribed words without commentary or quotes.`,
              },
            ],
          },
        })
      );

      const transcript = response.text?.trim() ?? "";
      if (!transcript) {
        res.status(422).json({ error: "Could not hear clear speech. Please speak closer to the microphone." });
        return;
      }

      res.json({ transcript });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/tts", async (req: Request, res: Response) => {
    try {
      const { text, language } = req.body ?? {};
      if (typeof text !== "string" || text.trim().length === 0) {
        res.status(400).json({ error: "No text provided for speech playback." });
        return;
      }

      const lang = sanitizeLanguage(language);
      const cleanedText = text
        .replace(/[*_`#>-]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 1500);

      const ai = getGenAI();

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-3.8-flash-lite-tts",
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: cleanedText,
                  speechMetadata: {
                    style: `Warm, calm, clear rural agricultural advisor speaking naturally in ${getLanguageName(lang)}`,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Kore" },
              },
            },
          },
        })
      );

      const audioBase64 =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!audioBase64) {
        res.status(502).json({ error: "Audio generation returned no speech data." });
        return;
      }

      res.json({ audioBase64, mimeType: "audio/wav" });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`VoiceSakhi server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start VoiceSakhi server:", err);
  process.exit(1);
});
