import { useCallback, useEffect, useState } from "react";
import { BookOpen, Camera, Mic, Sprout } from "lucide-react";
import { AskAssistantView } from "./components/AskAssistantView.tsx";
import { CropDiseaseView } from "./components/CropDiseaseView.tsx";
import { FarmingTipsView } from "./components/FarmingTipsView.tsx";
import { LANGUAGE_OPTIONS, TRANSLATIONS } from "./data/translations.ts";
import { useSpeechPlayback } from "./hooks/useSpeechPlayback.ts";
import type { ActiveTab, ChatMessage, Language, TopicFilter } from "./types.ts";

const STORAGE_KEYS = {
  language: "voicesakhi_lang_v1",
  autoSpeak: "voicesakhi_autospeak_v1",
  history: "voicesakhi_chat_history_v1",
};

function loadInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.language);
    if (saved === "te" || saved === "hi" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return "en";
}

function loadInitialAutoSpeak(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.autoSpeak);
    if (saved === "false") return false;
  } catch {
    // Ignore storage read errors
  }
  return true;
}

function loadInitialMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.history);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is ChatMessage =>
          typeof item === "object" &&
          item !== null &&
          typeof item.id === "string" &&
          (item.role === "user" || item.role === "assistant") &&
          typeof item.text === "string"
      )
      .slice(-40);
  } catch {
    return [];
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(loadInitialLanguage);
  const [activeTab, setActiveTab] = useState<ActiveTab>("ask");
  const [autoSpeak, setAutoSpeak] = useState<boolean>(loadInitialAutoSpeak);
  const [messages, setMessages] = useState<ChatMessage[]>(loadInitialMessages);
  const [isAsking, setIsAsking] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);

  const {
    speakingId,
    loadingAudioId,
    playbackError,
    clearPlaybackError,
    speak,
    stop,
  } = useSpeechPlayback();

  const strings = TRANSLATIONS[language];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // Ignore storage write errors
    }
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.autoSpeak, String(autoSpeak));
    } catch {
      // Ignore storage write errors
    }
  }, [autoSpeak]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore storage write errors
    }
  }, [messages]);

  const handleLanguageChange = (nextLang: Language) => {
    stop();
    setLanguage(nextLang);
  };

  const handleSendMessage = useCallback(
    async (text: string, topic: TopicFilter = "general") => {
      const trimmed = text.trim();
      if (!trimmed || isAsking) return;

      setAskError(null);
      clearPlaybackError();
      stop();

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text: trimmed,
        language,
        topic,
        timestamp: new Date().toISOString(),
      };

      const historySnapshot = messages.slice(-8).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      setMessages((prev) => [...prev, userMsg]);
      setIsAsking(true);

      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            language,
            topic,
            history: historySnapshot,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to reach VoiceSakhi right now.");
        }

        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: String(data.answer || ""),
          language,
          topic,
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, assistantMsg]);

        if (autoSpeak && assistantMsg.text) {
          void speak(assistantMsg.id, assistantMsg.text, language);
        }
      } catch (err) {
        setAskError(
          err instanceof Error ? err.message : "Could not get an answer. Please try again."
        );
      } finally {
        setIsAsking(false);
      }
    },
    [autoSpeak, clearPlaybackError, isAsking, language, messages, speak, stop]
  );

  const handleClearChat = () => {
    stop();
    setMessages([]);
    setAskError(null);
    clearPlaybackError();
    try {
      localStorage.removeItem(STORAGE_KEYS.history);
    } catch {
      // Ignore storage error
    }
  };

  const handleRouteToChatWithQuestion = (question: string, topic: TopicFilter = "crop_management") => {
    setActiveTab("ask");
    void handleSendMessage(question, topic);
  };

  const navItems: Array<{ id: ActiveTab; label: string; icon: typeof Mic }> = [
    { id: "ask", label: strings.navAsk, icon: Mic },
    { id: "disease", label: strings.navDisease, icon: Camera },
    { id: "tips", label: strings.navTips, icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#12261A] flex flex-col">
      {/* Top Navigation Bar (3-zone contract) */}
      <header className="sticky top-0 z-30 h-13 border-b border-[#D8E6DA] bg-white/95 backdrop-blur-md sm:h-16">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab("ask")}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-[#12261A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sprout className="h-5 w-5 text-[#15803D]" />
            <span>{strings.brandName}</span>
          </button>

          {/* Zone 2: Concise single-line navigation links on desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "border-[#15803D] text-[#15803D] font-semibold"
                      : "border-transparent text-[#4A6354] hover:text-[#12261A]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Clear Language Selector */}
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center gap-1 rounded-xl bg-[#EFF5F0] p-1 shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleLanguageChange(opt.code)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
                    active
                      ? "bg-[#15803D] text-white shadow-xs"
                      : "text-[#3D5947] hover:text-[#12261A]"
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 pb-24 sm:px-6 sm:py-8 md:pb-10">
        {activeTab === "ask" && (
          <AskAssistantView
            language={language}
            strings={strings}
            messages={messages}
            isAsking={isAsking}
            askError={askError}
            autoSpeak={autoSpeak}
            onToggleAutoSpeak={() => setAutoSpeak((prev) => !prev)}
            onSendMessage={handleSendMessage}
            onClearChat={handleClearChat}
            onDismissError={() => setAskError(null)}
            speakingId={speakingId}
            loadingAudioId={loadingAudioId}
            playbackError={playbackError}
            onToggleSpeak={speak}
          />
        )}

        {activeTab === "disease" && (
          <CropDiseaseView
            language={language}
            strings={strings}
            speakingId={speakingId}
            loadingAudioId={loadingAudioId}
            onToggleSpeak={speak}
            onAskFollowup={(question) => handleRouteToChatWithQuestion(question, "crop_management")}
          />
        )}

        {activeTab === "tips" && (
          <FarmingTipsView
            language={language}
            strings={strings}
            speakingId={speakingId}
            loadingAudioId={loadingAudioId}
            onToggleSpeak={speak}
            onAskAboutTip={(prompt, cat) => handleRouteToChatWithQuestion(prompt, cat)}
          />
        )}
      </main>

      {/* Quiet Helpline Footer (Desktop / Scroll bottom) */}
      <footer className="hidden md:block border-t border-[#D8E6DA] bg-white py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 text-xs text-[#4A6354]">
          <p>{strings.helplineNote}</p>
          <span className="whitespace-nowrap shrink-0 font-medium text-[#12261A]">
            {strings.brandName}
          </span>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Thumb-Zone Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 h-15 border-t border-[#D8E6DA] bg-white/95 backdrop-blur-md md:hidden pb-safe"
      >
        <div className="grid h-full grid-cols-3 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 px-1 transition-colors cursor-pointer ${
                  active ? "text-[#15803D]" : "text-[#4A6354]"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "stroke-[2.4]" : "stroke-[1.8]"}`} />
                <span className="max-w-full truncate text-[11px] font-semibold leading-none">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
