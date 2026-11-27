import { useCallback, useEffect, useRef, useState } from "react";
import { LANGUAGE_OPTIONS } from "../data/translations.ts";
import type { Language } from "../types.ts";

export function useSpeechPlayback() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const requestCounterRef = useRef(0);

  const stop = useCallback(() => {
    requestCounterRef.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setSpeakingId(null);
    setLoadingAudioId(null);
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  const playServerTTS = useCallback(
    async (id: string, text: string, language: Language, requestToken: number) => {
      setLoadingAudioId(id);
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, language }),
        });

        if (requestCounterRef.current !== requestToken) return;

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to play audio.");
        }

        const binary = atob(data.audioBase64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: data.mimeType || "audio/wav" });
        const url = URL.createObjectURL(blob);
        audioUrlRef.current = url;

        const audio = new Audio(url);
        audioRef.current = audio;

        audio.onended = () => {
          if (requestCounterRef.current === requestToken) {
            setSpeakingId(null);
          }
          if (audioUrlRef.current) {
            URL.revokeObjectURL(audioUrlRef.current);
            audioUrlRef.current = null;
          }
        };
        audio.onerror = () => {
          if (requestCounterRef.current === requestToken) {
            setSpeakingId(null);
            setPlaybackError("Could not play generated audio on this device.");
          }
        };

        setLoadingAudioId(null);
        setSpeakingId(id);
        await audio.play();
      } catch (err) {
        if (requestCounterRef.current === requestToken) {
          setLoadingAudioId(null);
          setSpeakingId(null);
          setPlaybackError(err instanceof Error ? err.message : "Audio playback failed.");
        }
      }
    },
    []
  );

  const speak = useCallback(
    async (id: string, rawText: string, language: Language) => {
      setPlaybackError(null);
      if (speakingId === id || loadingAudioId === id) {
        stop();
        return;
      }

      stop();
      const token = requestCounterRef.current;
      const cleanText = rawText
        .replace(/[*_`#>]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      if (!cleanText) return;

      const langMeta = LANGUAGE_OPTIONS.find((item) => item.code === language);
      const speechCode = langMeta?.speechCode ?? "en-IN";

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        const voices = window.speechSynthesis.getVoices();
        const matchingVoice = voices.find((v) =>
          v.lang.toLowerCase().startsWith(language.toLowerCase())
        );

        if (matchingVoice) {
          try {
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utterance.voice = matchingVoice;
            utterance.lang = matchingVoice.lang || speechCode;
            utterance.rate = 0.95;

            utterance.onstart = () => {
              if (requestCounterRef.current === token) {
                setSpeakingId(id);
              }
            };
            utterance.onend = () => {
              if (requestCounterRef.current === token) {
                setSpeakingId(null);
              }
            };
            utterance.onerror = () => {
              if (requestCounterRef.current === token) {
                playServerTTS(id, cleanText, language, token);
              }
            };

            setSpeakingId(id);
            window.speechSynthesis.speak(utterance);
            return;
          } catch {
            // Fall through to server TTS
          }
        }
      }

      await playServerTTS(id, cleanText, language, token);
    },
    [loadingAudioId, playServerTTS, speakingId, stop]
  );

  return {
    speakingId,
    loadingAudioId,
    playbackError,
    clearPlaybackError: () => setPlaybackError(null),
    speak,
    stop,
  };
}
