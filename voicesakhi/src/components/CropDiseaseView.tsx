import { useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Volume2,
} from "lucide-react";
import type { LocalizedStrings } from "../data/translations.ts";
import type { DiseaseAnalysis, Language } from "../types.ts";

interface CropDiseaseViewProps {
  language: Language;
  strings: LocalizedStrings;
  speakingId: string | null;
  loadingAudioId: string | null;
  onToggleSpeak: (id: string, text: string, lang: Language) => void;
  onAskFollowup: (question: string) => void;
}

const SAMPLE_LEAF_IMAGE = "/src/assets/images/crop_disease_leaf_1795774363126.jpg";

async function resizeImageToDataUrl(
  sourceBlob: Blob,
  maxDim = 1400
): Promise<{ dataUrl: string; mimeType: "image/jpeg" | "image/png" | "image/webp" }> {
  const bitmapUrl = URL.createObjectURL(sourceBlob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not read selected image."));
      el.src = bitmapUrl;
    });

    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Unable to prepare image.");
    }
    ctx.drawImage(img, 0, 0, width, height);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
    return { dataUrl, mimeType: "image/jpeg" };
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

export function CropDiseaseView({
  language,
  strings,
  speakingId,
  loadingAudioId,
  onToggleSpeak,
  onAskFollowup,
}: CropDiseaseViewProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const [notes, setNotes] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DiseaseAnalysis | null>(null);
  const [guideImgError, setGuideImgError] = useState(false);

  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError(null);
    setAnalysis(null);

    try {
      const prepared = await resizeImageToDataUrl(file);
      setPreviewUrl(prepared.dataUrl);
      setMimeType(prepared.mimeType);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the selected photo.");
    }
  };

  const handleLoadSample = async () => {
    setError(null);
    setAnalysis(null);
    try {
      const res = await fetch(SAMPLE_LEAF_IMAGE);
      if (!res.ok) throw new Error("Sample photo unavailable.");
      const blob = await res.blob();
      const prepared = await resizeImageToDataUrl(blob);
      setPreviewUrl(prepared.dataUrl);
      setMimeType(prepared.mimeType);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load sample leaf photo.");
    }
  };

  const handleAnalyze = async () => {
    if (!previewUrl || isAnalyzing) return;
    setError(null);
    setIsAnalyzing(true);
    setAnalysis(null);

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: previewUrl,
          mimeType,
          language,
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not inspect crop photo.");
      }
      setAnalysis(data.analysis as DiseaseAnalysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearSelection = () => {
    setPreviewUrl(null);
    setAnalysis(null);
    setError(null);
  };

  const audioId = "disease-analysis-speech";
  const isSpeaking = speakingId === audioId;
  const isAudioLoading = loadingAudioId === audioId;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-3xl border border-[#D8E6DA] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-[#12261A] text-balance sm:text-3xl">
          {strings.diseaseTitle}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4A6354] sm:text-base">
          {strings.diseaseSubtitle}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
        {/* Left Column: Photo Upload & Camera Controls */}
        <section className="flex flex-col justify-between space-y-5 rounded-3xl border border-[#D8E6DA] bg-white p-6">
          <div className="space-y-5">
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
            <input
              ref={uploadInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] cursor-pointer"
              >
                <Camera className="h-5 w-5" />
                <span>{strings.takePhotoLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => uploadInputRef.current?.click()}
                className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-[#15803D] bg-[#ECFDF3] px-4 py-3 text-sm font-semibold text-[#15803D] transition-colors hover:bg-[#DCFCE7] cursor-pointer"
              >
                <Upload className="h-5 w-5" />
                <span>{strings.choosePhotoLabel}</span>
              </button>
            </div>

            {/* Image Preview or Guide Card */}
            {previewUrl ? (
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-2xl border border-[#D8E6DA] bg-[#F7FAF7]">
                  <img
                    src={previewUrl}
                    alt="Selected crop photo for inspection"
                    referrerPolicy="no-referrer"
                    className="max-h-72 w-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="absolute right-3 top-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D8E6DA] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#991B1B] shadow-xs hover:bg-[#FEF2F2] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{strings.clearPhotoBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E2ECE4] bg-[#F7FAF7] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  {!guideImgError ? (
                    <img
                      src={SAMPLE_LEAF_IMAGE}
                      alt="Clear daylight close-up photo of a crop leaf showing yellow spots"
                      referrerPolicy="no-referrer"
                      onError={() => setGuideImgError(true)}
                      className="h-32 w-full rounded-xl object-cover sm:h-28 sm:w-36 shrink-0"
                    />
                  ) : null}
                  <div className="space-y-2">
                    <h2 className="text-sm font-semibold text-[#12261A]">
                      {strings.photoGuideTitle}
                    </h2>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[#4A6354]">
                      {strings.photoGuideBullets.map((tip) => (
                        <li key={tip} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#15803D] font-bold">
                            ·
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={handleLoadSample}
                      className="mt-1 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#CFE0D2] bg-white px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#ECFDF3] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{strings.sampleLeafLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="crop-notes" className="block text-sm font-medium text-[#12261A]">
                {strings.notesLabel}
              </label>
              <input
                id="crop-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={strings.notesPlaceholder}
                maxLength={400}
                className="min-h-[48px] w-full rounded-2xl border border-[#CFE0D2] bg-white px-4 py-2.5 text-sm text-[#12261A] placeholder:text-[#5F7868] focus:border-[#15803D] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={!previewUrl || isAnalyzing}
            onClick={handleAnalyze}
            className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#15803D] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#166534] disabled:bg-[#A3C4AE] cursor-pointer"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>{strings.analyzingPhoto}</span>
              </>
            ) : (
              <span>{strings.analyzePhotoBtn}</span>
            )}
          </button>
        </section>

        {/* Right Column: Structured Guidance & Mandatory Uncertainty Notice */}
        <section className="flex flex-col rounded-3xl border border-[#D8E6DA] bg-white p-6">
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {!analysis && !isAnalyzing ? (
            <div className="flex flex-1 flex-col justify-center space-y-4 py-8">
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-[#92400E]">
                      {strings.uncertaintyHeading}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#78350F]">
                      {strings.helplineNote}
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-[#4A6354]">{strings.diseaseSubtitle}</p>
            </div>
          ) : isAnalyzing ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-12 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-[#15803D]" />
              <p className="text-sm font-medium text-[#12261A]">{strings.analyzingPhoto}</p>
            </div>
          ) : analysis ? (
            <div className="space-y-5">
              {/* Uncertainty Banner */}
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-[#92400E]">
                      {strings.uncertaintyHeading}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#78350F]">
                      {analysis.uncertaintyNote}
                    </p>
                  </div>
                </div>
              </div>

              {!analysis.isPlantImage ? (
                <div className="rounded-2xl border border-[#E2ECE4] bg-[#F7FAF7] p-4 text-sm text-[#12261A]">
                  <p className="font-medium">{strings.invalidPlantNotice}</p>
                  <p className="mt-2 text-[#4A6354]">{analysis.observations}</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 border-b border-[#E7F0E9] pb-4">
                    <div>
                      <p className="text-xs font-medium text-[#4A6354]">
                        {strings.cropObservedLabel}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-[#12261A]">
                        {analysis.cropGuess}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#4A6354]">
                        {strings.visibleSymptomsLabel}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#1F3A29]">
                        {analysis.observations}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 border-b border-[#E7F0E9] pb-4">
                    <h3 className="text-sm font-semibold text-[#12261A]">
                      {strings.possibleCausesLabel}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#1F3A29]">
                      {analysis.possibleCauses.map((cause, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-semibold text-[#15803D] tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{cause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-[#12261A]">
                      {strings.safeStepsLabel}
                    </h3>
                    <ul className="space-y-2 text-sm text-[#1F3A29]">
                      {analysis.immediateSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-[#E7F0E9] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    onToggleSpeak(
                      audioId,
                      `${analysis.summaryForSpeech} ${analysis.uncertaintyNote}`,
                      language
                    )
                  }
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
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
                  onClick={() =>
                    onAskFollowup(
                      `${analysis.cropGuess}: ${analysis.observations} (${analysis.possibleCauses.join(", ")})`
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D8E6DA] bg-white px-4 py-2 text-sm font-semibold text-[#12261A] transition-colors hover:bg-[#F7FAF7] cursor-pointer"
                >
                  <MessageSquarePlus className="h-4 w-4 text-[#15803D]" />
                  <span>{strings.askFollowupBtn}</span>
                </button>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
