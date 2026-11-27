export type Language = "te" | "hi" | "en";

export type ActiveTab = "ask" | "disease" | "tips";

export type TopicFilter = "general" | "fertilizer" | "irrigation" | "crop_management";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  language: Language;
  timestamp: string;
  topic?: TopicFilter;
  imagePreviewUrl?: string;
}

export interface DiseaseAnalysis {
  isPlantImage: boolean;
  cropGuess: string;
  observations: string;
  possibleCauses: string[];
  uncertaintyNote: string;
  immediateSteps: string[];
  summaryForSpeech: string;
}

export interface FarmingTipItem {
  id: string;
  category: "fertilizer" | "irrigation" | "crop_management";
  title: string;
  summary: string;
  steps: string[];
  askPrompt: string;
}
