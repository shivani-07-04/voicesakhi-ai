import { useState } from "react";
import { Droplets, Leaf, Loader2, MessageSquarePlus, Sprout, Square, Volume2 } from "lucide-react";
import { FARMING_TIPS, type LocalizedStrings } from "../data/translations.ts";
import type { Language } from "../types.ts";

interface FarmingTipsViewProps {
  language: Language;
  strings: LocalizedStrings;
  speakingId: string | null;
  loadingAudioId: string | null;
  onToggleSpeak: (id: string, text: string, lang: Language) => void;
  onAskAboutTip: (prompt: string, category: "fertilizer" | "irrigation" | "crop_management") => void;
}

type CategoryFilter = "all" | "fertilizer" | "irrigation" | "crop_management";

const SOIL_TIPS_IMAGE = "/src/assets/images/farming_tips_soil_1795774363784.jpg";
const CATEGORIES: CategoryFilter[] = ["all", "fertilizer", "irrigation", "crop_management"];

export function FarmingTipsView({
  language,
  strings,
  speakingId,
  loadingAudioId,
  onToggleSpeak,
  onAskAboutTip,
}: FarmingTipsViewProps) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [imgError, setImgError] = useState(false);

  const tips = FARMING_TIPS[language].filter(
    (tip) => category === "all" || tip.category === category
  );

  const getCategoryIcon = (cat: "fertilizer" | "irrigation" | "crop_management") => {
    if (cat === "fertilizer") return <Sprout className="h-5 w-5 text-[#15803D]" />;
    if (cat === "irrigation") return <Droplets className="h-5 w-5 text-[#15803D]" />;
    return <Leaf className="h-5 w-5 text-[#15803D]" />;
  };

  return (
    <div className="space-y-6">
      {/* Header Split with Editorial Soil Photography */}
      <section className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#D8E6DA] bg-white lg:grid-cols-[1fr_360px] lg:items-stretch">
        <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#12261A] text-balance sm:text-3xl">
              {strings.tipsTitle}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#4A6354] sm:text-base">
              {strings.tipsSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl bg-[#EFF5F0] p-1.5 self-start">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                    active
                      ? "bg-white text-[#15803D] shadow-xs"
                      : "text-[#3D5947] hover:text-[#12261A]"
                  }`}
                >
                  {strings.tipCategories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[180px] bg-[#1D4B2C]">
          {!imgError ? (
            <img
              src={SOIL_TIPS_IMAGE}
              alt="Young green crop seedlings in dark moist soil with drip irrigation"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>
      </section>

      {/* Farming Tip Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {tips.map((tip) => {
          const audioId = `tip-${tip.id}`;
          const isSpeaking = speakingId === audioId;
          const isAudioLoading = loadingAudioId === audioId;
          const speechText = `${tip.title}. ${tip.summary} ${tip.steps.join(" ")}`;

          return (
            <article
              key={tip.id}
              className="flex flex-col justify-between rounded-3xl border border-[#D8E6DA] bg-white p-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#4A6354]">
                      {strings.tipCategories[tip.category]}
                    </p>
                    <h2 className="text-lg font-bold leading-snug text-[#12261A]">{tip.title}</h2>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF3]">
                    {getCategoryIcon(tip.category)}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#3D5947]">{tip.summary}</p>

                <ol className="space-y-2 border-t border-[#E7F0E9] pt-4 text-sm text-[#1F3A29]">
                  {tip.steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#15803D] tabular-nums">
                        {index + 1}.
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#E7F0E9] pt-4">
                <button
                  type="button"
                  onClick={() => onToggleSpeak(audioId, speechText, language)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSpeaking
                      ? "bg-[#12261A] text-white"
                      : "border border-[#CBE0CF] bg-[#ECFDF3] text-[#15803D] hover:bg-[#DCFCE7]"
                  }`}
                >
                  {isAudioLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{strings.loadingAudio}</span>
                    </>
                  ) : isSpeaking ? (
                    <>
                      <Square className="h-4 w-4 fill-current" />
                      <span>{strings.stopAudioLabel}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      <span>{strings.listenLabel}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onAskAboutTip(tip.askPrompt, tip.category)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D8E6DA] bg-white px-4 py-2 text-xs font-semibold text-[#12261A] transition-colors hover:bg-[#F7FAF7] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquarePlus className="h-4 w-4 text-[#15803D]" />
                  <span>{strings.askAboutTipBtn}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
