import { useCallback, useEffect, useRef, useState } from "react";
import { LANGUAGE_OPTIONS } from "../data/translations.ts";
import type { Language } from "../types.ts";

export type VoiceInputMode = "idle" | "listening" | "recording" | "transcribing";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

interface UseVoiceInputOptions {
  language: Language;
  micErrorFallback: string;
  onTranscript: (text: string) => void;
}

export function useVoiceInput({ language, micErrorFallback, onTranscript }: UseVoiceInputOptions) {
  const [mode, setMode] = useState<VoiceInputMode>("idle");
  const [interimText, setInterimText] = useState("");
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const finalTranscriptRef = useRef("");

  const cleanupMediaStream = useCallback(() => {
    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }
  }, []);

  const stopVoiceInput = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore already stopped recognition
      }
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
    }
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      cleanupMediaStream();
    };
  }, [cleanupMediaStream]);

  const startMediaRecording = useCallback(async () => {
    setVoiceError(null);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setVoiceError(micErrorFallback);
      setMode("idle");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];

      const mimeCandidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
      const supportedMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
      const recorder = supportedMime
        ? new MediaRecorder(stream, { mimeType: supportedMime })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        cleanupMediaStream();
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        chunksRef.current = [];
        mediaRecorderRef.current = null;

        if (blob.size < 400) {
          setMode("idle");
          return;
        }

        setMode("transcribing");
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(String(reader.result || ""));
            reader.onerror = () => reject(new Error("Failed to read audio recording."));
            reader.readAsDataURL(blob);
          });

          const res = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64: base64,
              mimeType: blob.type || "audio/webm",
              language,
            }),
          });
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || "Could not transcribe voice.");
          }
          if (data.transcript) {
            onTranscript(data.transcript);
          }
        } catch (err) {
          setVoiceError(err instanceof Error ? err.message : micErrorFallback);
        } finally {
          setMode("idle");
        }
      };

      recorder.start();
      setMode("recording");
    } catch {
      cleanupMediaStream();
      setVoiceError(micErrorFallback);
      setMode("idle");
    }
  }, [cleanupMediaStream, language, micErrorFallback, onTranscript]);

  const startVoiceInput = useCallback(() => {
    setVoiceError(null);
    setInterimText("");
    finalTranscriptRef.current = "";

    if (mode === "listening" || mode === "recording") {
      stopVoiceInput();
      return;
    }
    if (mode === "transcribing") return;

    const SpeechRecognitionCtor = getSpeechRecognitionCtor();
    if (!SpeechRecognitionCtor) {
      void startMediaRecording();
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      const langMeta = LANGUAGE_OPTIONS.find((item) => item.code === language);
      recognition.lang = langMeta?.speechCode ?? "en-IN";
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        let interim = "";
        let finalized = finalTranscriptRef.current;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? "";
          if (result.isFinal) {
            finalized = `${finalized} ${text}`.trim();
          } else {
            interim += text;
          }
        }

        finalTranscriptRef.current = finalized;
        setInterimText(`${finalized} ${interim}`.trim());
      };

      recognition.onerror = (event) => {
        recognitionRef.current = null;
        setInterimText("");

        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setVoiceError(micErrorFallback);
          setMode("idle");
          return;
        }
        if (event.error === "aborted" || event.error === "no-speech") {
          setMode("idle");
          return;
        }

        // Network or language-not-supported: fall back to MediaRecorder + Gemini transcription
        void startMediaRecording();
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        const captured = finalTranscriptRef.current.trim();
        finalTranscriptRef.current = "";
        setInterimText("");
        setMode("idle");
        if (captured) {
          onTranscript(captured);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setMode("listening");
    } catch {
      void startMediaRecording();
    }
  }, [language, micErrorFallback, mode, onTranscript, startMediaRecording, stopVoiceInput]);

  return {
    mode,
    interimText,
    voiceError,
    clearVoiceError: () => setVoiceError(null),
    startVoiceInput,
    stopVoiceInput,
  };
}
