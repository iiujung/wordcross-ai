import { VocabularyWord, CrosswordData } from "../types";

// Mock data for Crossword Generation
const mockCrosswordData: CrosswordData = {
  words: [
    { answer: "HELLO", clue: "A common greeting", row: 0, col: 0, orientation: "across" },
    { answer: "WORLD", clue: "The planet we live on", row: 2, col: 0, orientation: "across" },
    { answer: "CODE", clue: "Program instructions", row: 0, col: 6, orientation: "down" },
    { answer: "REACT", clue: "A JavaScript library", row: 4, col: 2, orientation: "across" }
  ],
  theme: "Mock Theme"
};

// Mock data for Word Discovery
const mockDiscoveryData = [
  { word: "Serendipity", definition: "The occurrence of events by chance in a happy or beneficial way." },
  { word: "Ephemeral", definition: "Lasting for a very short time." },
  { word: "Luminous", definition: "Full of or shedding light; bright or shining." },
  { word: "Vellichor", definition: "The strange wistfulness of used bookstores." },
  { word: "Petrichor", definition: "A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather." }
];

export const generateCrosswordFromList = async (words: VocabularyWord[]): Promise<CrosswordData> => {
  console.log("Mocking generateCrosswordFromList with words:", words);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockCrosswordData;
};

export const generateDailyChallenge = async (): Promise<CrosswordData> => {
  console.log("Mocking generateDailyChallenge");
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockCrosswordData;
};

export const discoverNewWords = async (context: string, existingWords: VocabularyWord[]): Promise<Omit<VocabularyWord, 'id' | 'addedAt'>[]> => {
  console.log("Mocking discoverNewWords with context:", context);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockDiscoveryData;
};
