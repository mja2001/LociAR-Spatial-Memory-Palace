export interface FlashcardItem {
  id: string;
  topic: "AR" | "AI" | "Web3";
  question: string;
  answer: string;
  landmarkHint: string;
  reviewCount: number;
  mastered: boolean;
}

export const STUDY_DECKS: Record<"AR" | "AI" | "Web3", FlashcardItem[]> = {
  AR: [
    {
      id: "ar-1",
      topic: "AR",
      question: "Method of Loci",
      answer: "Memory technique tying concepts to physical spatial landmarks.",
      landmarkHint: "Place near your desk lamp",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "ar-2",
      topic: "AR",
      question: "6DoF Tracking",
      answer: "Tracks 3 rotational axes (pitch, yaw, roll) and 3 positional axes (X, Y, Z).",
      landmarkHint: "Place above your monitor",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "ar-3",
      topic: "AR",
      question: "Spatial Anchoring",
      answer: "Locks 3D virtual objects to persistent real-world coordinates.",
      landmarkHint: "Place beside the bookshelf",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "ar-4",
      topic: "AR",
      question: "Occlusion in AR",
      answer: "Masks virtual geometry behind real physical surfaces for realistic depth.",
      landmarkHint: "Place near the doorway",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "ar-5",
      topic: "AR",
      question: "SIK Pinch Gesture",
      answer: "Index-to-thumb pinch detected via hand tracking for direct 3D manipulation.",
      landmarkHint: "Place near your keyboard",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "ar-6",
      topic: "AR",
      question: "Spaced Repetition",
      answer: "Schedules harder cards more frequently to strengthen long-term recall.",
      landmarkHint: "Place by the window",
      reviewCount: 0,
      mastered: false,
    },
  ],
  AI: [
    {
      id: "ai-1",
      topic: "AI",
      question: "Self-Attention",
      answer: "Weighs relationships between every token in a sequence in parallel.",
      landmarkHint: "Place above your monitor",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "ai-2",
      topic: "AI",
      question: "RAG Pipeline",
      answer: "Retrieves external grounded context before generating a model response.",
      landmarkHint: "Place beside the bookshelf",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "ai-3",
      topic: "AI",
      question: "Quantization",
      answer: "Reduces weight precision (e.g., FP16 to INT4) for faster edge inference.",
      landmarkHint: "Place near your desk lamp",
      reviewCount: 0,
      mastered: false,
    },
  ],
  Web3: [
    {
      id: "w3-1",
      topic: "Web3",
      question: "Zero-Knowledge Proof",
      answer: "Proves a statement is valid without revealing the underlying secret inputs.",
      landmarkHint: "Place near the doorway",
      reviewCount: 0,
      mastered: false,
    },
    {
      id: "w3-2",
      topic: "Web3",
      question: "Content-Addressed Storage",
      answer: "Identifies files by cryptographic hash (CID) rather than server location.",
      landmarkHint: "Place beside the bookshelf",
      reviewCount: 0,
      mastered: false,
    },
  ],
};

export function sortByReviewPriority(cards: FlashcardItem[]): FlashcardItem[] {
  return [...cards].sort((a, b) => {
    if (a.mastered !== b.mastered) return a.mastered ? 1 : -1;
    return b.reviewCount - a.reviewCount;
  });
}
