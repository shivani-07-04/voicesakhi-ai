import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Loader2,
  Mic,
  Send,
  Sprout,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { LocalizedStrings } from "../data/translations.ts";
import { useVoiceInput } from "../hooks/useVoiceInput.ts";
import type { ChatMessage, Language, TopicFilter } from "../types.ts";

interface AskAssistantViewProps {
  language: Language;
  strings: LocalizedStrings;
  messages: ChatMessage[];
  isAsking: boolean;
  askError: string | null;
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
  onSendMessage: (text: string, topic: TopicFilter) => void;
  onClearChat: () => void;
  onDismissError: () => void;
  speakingId: string | null;
  loadingAudioId: string | null;
  playbackError: string | null;
  onToggleSpeak: (id: string, text: string, lang: Language) => void;
}

const HERO_FARM_IMAGE = "/src/assets/images/hero_indian_farm_1795774362524.jpg";
const TOPIC_ORDER: TopicFilter[] = ["general", "fertilizer", "irrigation", "crop_management"];

export function AskAssistantView({
  language,
  strings,
  messages,
  isAsking,
  askError,
  autoSpeak,
  onToggleAutoSpeak,
  onSendMessage,
  onClearChat,
  onDismissError,
  speakingId,
  loadingAudioId,
  playbackError,
  onToggleSpeak,
}: AskAssistantViewProps) {
  const [inputText, setInputText] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<TopicFilter>("general");
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const { mode, interimText, voiceError, clearVoiceError, startVoiceInput } = useVoiceInput({
    language,
    micErrorFallback: strings.micErrorFallback,
    onTranscript: (spokenText) => {
      if (spokenText.trim()) {
        onSendMessage(spokenText.trim(), selectedTopic);
      }
    },
  });

  useEffect(() => {
    if (messages.length > 0 || isAsking) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages.length, isAsking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || isAsking) return;
    setInputText("");
    onSendMessage(trimmed, selectedTopic);
  };

  const isListeningOrRecording = mode === "listening" || mode === "recording";
  const isTranscribing = mode === "transcribing";

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Sunlit Hero Banner with Primary Voice Action */}
      <section className="relative overflow-hidden rounded-3xl border border-[#D8E6DA] bg-[#143D23]">
        {!heroImageError ? (
          <img
            src={HERO_FARM_IMAGE}
            alt="Green terraced Indian farmland in morning sunlight"
            referrerPolicy="no-referrer"
            onError={() => setHeroImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C2916]/90 via-[#123820]/80 to-[#143D23]/55"
        />

        <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium tracking-wide text-[#B7E4C7]">
              {strings.heroEyebrow}
            </p>
            <h1 className="text-2xl font-bold leading-snug text-white text-balance sm:text-3xl">
              {strings.heroTitle}
            </h1>
            <p className="text-sm leading-relaxed text-[#E6F4EA] sm:text-base">
              {strings.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
            <button
              type="button"
              onClick={startVoiceInput}
              disabled={isTranscribing || isAsking}
              className={`inline-flex min-h-[56px] items-center justify-center gap-3 rounded-2xl px-6 py-3.5 text-base font-semibold shadow-sm transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
                isListeningOrRecording
                  ? "bg-[#B91C1C] text-white hover:bg-[#991B1B]"
                  : "bg-white text-[#12261A] hover:bg-[#ECFDF3]"
              }`}
            >
              {isTranscribing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin text-[#15803D]" />
                  <span>{strings.transcribingText}</span>
                </>
              ) : isListeningOrRecording ? (
                <>
                  <Square className="h-5 w-5 fill-current" />
                  <span>{strings.tapToStop}</span>
                </>
              ) : (
                <>
                  <Mic className="h-5 w-5 text-[#15803D]" />
                  <span>{strings.tapToSpeak}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        {/* Left Sidebar: Topic Focus, Quick Questions, Audio & History Controls */}
        <aside className="space-y-5 rounded-3xl border border-[#D8E6DA] bg-white p-5">
          <div className="space-y-2.5">
            <h2 className="text-sm font-semibold text-[#12261A]">{strings.quickQuestionsTitle}</h2>

            {/* Topic Selector (Interactive Buttons) */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#EFF5F0] p-1">
              {TOPIC_ORDER.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`min-h-[40px] rounded-lg px-2.5 py-2 text-xs font-medium transition-colors truncate cursor-pointer ${
                      active
                        ? "bg-white text-[#15803D] shadow-xs"
                        : "text-[#3D5947] hover:text-[#12261A]"
                    }`}
                  >
                    {strings.topicLabels[topic]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#E7F0E9] border-t border-[#E7F0E9]">
            {strings.quickQuestions.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={isAsking}
                onClick={() => onSendMessage(item.prompt, item.topic)}
                className="flex min-h-[48px] w-full items-center justify-between gap-3 py-3 text-left text-sm font-medium text-[#1F3A29] transition-colors hover:text-[#15803D] disabled:opacity-50 cursor-pointer"
              >
                <span className="leading-snug">{item.label}</span>
                <Send className="h-4 w-4 shrink-0 text-[#5B7B67]" />
              </button>
            ))}
          </div>

          <div className="space-y-3 border-t border-[#E7F0E9] pt-4">
            <button
              type="button"
              onClick={onToggleAutoSpeak}
              aria-pressed={autoSpeak}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#D8E6DA] bg-[#F7FAF7] px-3.5 py-2.5 text-sm font-medium text-[#12261A] transition-colors hover:bg-[#EFF5F0] cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                {autoSpeak ? (
                  <Volume2 className="h-4 w-4 text-[#15803D]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-[#5B7B67]" />
                )}
                <span>{strings.autoSpeakLabel}</span>
              </span>
              <span
                className={`text-xs font-semibold ${
                  autoSpeak ? "text-[#15803D]" : "text-[#5B7B67]"
                }`}
              >
                {autoSpeak ? "ON" : "OFF"}
              </span>
            </button>

            {messages.length > 0 ? (
              !confirmingClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmingClear(true)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5D3D3] bg-white px-3.5 py-2.5 text-sm font-medium text-[#991B1B] transition-colors hover:bg-[#FEF2F2] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>{strings.clearChat}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClearChat();
                      setConfirmingClear(false);
                    }}
                    className="min-h-[44px] flex-1 rounded-xl bg-[#B91C1C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#991B1B] cursor-pointer"
                  >
                    {strings.confirmClear}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingClear(false)}
                    className="min-h-[44px] rounded-xl border border-[#D8E6DA] bg-white px-3 py-2 text-xs font-medium text-[#3D5947] hover:bg-[#F7FAF7] cursor-pointer"
                  >
                    {strings.cancelLabel}
                  </button>
                </div>
              )
            ) : null}
          </div>

          <p className="text-xs leading-relaxed text-[#4A6354]">{strings.weatherNotice}</p>
        </aside>

        {/* Right Workspace: Conversation Thread & Voice/Text Composer */}
        <section className="flex flex-col rounded-3xl border border-[#D8E6DA] bg-white">
          {/* Active Voice Feedback Banner */}
          {(isListeningOrRecording || isTranscribing) && (
            <div className="flex items-center justify-between gap-3 border-b border-[#D8E6DA] bg-[#ECFDF3] px-5 py-3.5 rounded-t-3xl">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#15803D]">
                  {mode === "listening"
                    ? strings.listeningText
                    : mode === "recording"
                      ? strings.recordingText
                      : strings.transcribingText}
                </p>
                {interimText ? (
                  <p className="text-sm text-[#12261A]">{interimText}</p>
                ) : null}
              </div>
              {isListeningOrRecording && (
                <button
                  type="button"
                  onClick={startVoiceInput}
                  className="min-h-[44px] rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {strings.tapToStop}
                </button>
              )}
            </div>
          )}

          {/* Error Alerts */}
          {(askError || voiceError || playbackError) && (
            <div
              role="alert"
              className="mx-5 mt-5 flex items-start justify-between gap-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{askError || voiceError || playbackError}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onDismissError();
                  clearVoiceError();
                }}
                className="text-xs font-semibold underline shrink-0 cursor-pointer"
              >
                {strings.cancelLabel}
              </button>
            </div>
          )}

          {/* Chat Thread */}
          <div className="min-h-[340px] max-h-[540px] flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
            {messages.length === 0 && !isAsking ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center px-4">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFDF3] text-[#15803D]">
                  <Sprout className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-[#12261A]">{strings.emptyChatTitle}</h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#4A6354]">
                  {strings.emptyChatHint}
                </p>
              </div>
            ) : (
              <>
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  const isSpeaking = speakingId === msg.id;
                  const isAudioLoading = loadingAudioId === msg.id;

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-4 py-3.5 ${
                          isUser
                            ? "bg-[#15803D] text-white"
                            : "border border-[#E2ECE4] bg-[#F7FAF7] text-[#12261A]"
                        }`}
                      >
                        <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
                          {msg.text}
                        </div>

                        {!isUser && (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2ECE4] pt-2.5">
                            <span className="text-xs text-[#4A6354] tabular-nums">
                              {strings.brandName} · {formatTime(msg.timestamp)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleSpeak(msg.id, msg.text, msg.language)}
                              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                isSpeaking
                                  ? "bg-[#12261A] text-white"
                                  : "bg-white text-[#15803D] border border-[#CBE0CF] hover:bg-[#ECFDF3]"
                              }`}
                            >
                              {isAudioLoading ? (
                                <>
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  <span>{strings.loadingAudio}</span>
                                </>
                              ) : isSpeaking ? (
                                <>
                                  <Square className="h-3.5 w-3.5 fill-current" />
                                  <span>{strings.stopAudioLabel}</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="h-3.5 w-3.5" />
                                  <span>{strings.listenLabel}</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {isUser && (
                          <div className="mt-1.5 text-right text-[11px] text-[#DCFCE7] tabular-nums">
                            {formatTime(msg.timestamp)}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {isAsking && (
                  <div className="flex items-start">
                    <div className="inline-flex items-center gap-3 rounded-2xl border border-[#E2ECE4] bg-[#F7FAF7] px-4 py-3.5 text-sm font-medium text-[#15803D]">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{strings.loadingAnswer}</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input Bar: Large Voice Button + Text Box + Send */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[#E2ECE4] bg-[#FAFCFA] p-4 rounded-b-3xl"
          >
            <div className="flex items-end gap-2.5">
              <button
                type="button"
                onClick={startVoiceInput}
                disabled={isTranscribing || isAsking}
                aria-label={isListeningOrRecording ? strings.tapToStop : strings.tapToSpeak}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors cursor-pointer disabled:opacity-50 ${
                  isListeningOrRecording
                    ? "bg-[#B91C1C] text-white hover:bg-[#991B1B]"
                    : "bg-[#15803D] text-white hover:bg-[#166534]"
                }`}
              >
                {isTranscribing ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : isListeningOrRecording ? (
                  <Square className="h-5 w-5 fill-current" />
                ) : (
                  <Mic className="h-5 w-5" />
                )}
              </button>

              <textarea
                rows={1}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder={strings.askPlaceholder}
                className="min-h-[48px] max-h-32 flex-1 resize-none rounded-2xl border border-[#CFE0D2] bg-white px-4 py-3 text-base text-[#12261A] placeholder:text-[#5F7868] focus:border-[#15803D] focus:outline-none"
              />

              <button
                type="submit"
                disabled={!inputText.trim() || isAsking}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:bg-[#A3C4AE] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">{strings.sendButton}</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
