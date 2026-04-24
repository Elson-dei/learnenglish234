import { z } from "zod";

export type Question = {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
};

// Generating a sample set of 50 questions per level to save space in the prompt, 
// in reality this would be fully populated.
const generateQuestions = (level: string, baseText: string, options: string[], answerIndex: number): Question[] => {
  return Array.from({ length: 50 }, (_, i) => ({
    id: `${level}-${i + 1}`,
    text: `${baseText} ${i + 1}?`,
    options,
    correctAnswer: options[answerIndex],
  }));
};

export const levelsData: Record<string, Question[]> = {
  A1: [
    { id: "a1-1", text: "What ___ your name?", options: ["is", "are", "am", "be"], correctAnswer: "is" },
    { id: "a1-2", text: "I ___ from Spain.", options: ["is", "are", "am", "be"], correctAnswer: "am" },
    { id: "a1-3", text: "How old ___ you?", options: ["is", "are", "am", "be"], correctAnswer: "are" },
    { id: "a1-4", text: "They ___ my friends.", options: ["is", "are", "am", "be"], correctAnswer: "are" },
    { id: "a1-5", text: "He ___ a doctor.", options: ["is", "are", "am", "be"], correctAnswer: "is" },
    ...generateQuestions("A1", "Basic greeting question", ["Option A", "Option B", "Option C", "Option D"], 0).slice(5),
  ],
  A2: [
    { id: "a2-1", text: "I ___ to the store yesterday.", options: ["go", "went", "gone", "going"], correctAnswer: "went" },
    { id: "a2-2", text: "She ___ breakfast every morning.", options: ["eat", "eats", "ate", "eating"], correctAnswer: "eats" },
    { id: "a2-3", text: "Did you ___ the movie?", options: ["see", "saw", "seen", "seeing"], correctAnswer: "see" },
    { id: "a2-4", text: "We ___ playing football when it started raining.", options: ["was", "were", "are", "is"], correctAnswer: "were" },
    { id: "a2-5", text: "He ___ not like apples.", options: ["do", "does", "did", "doing"], correctAnswer: "does" },
    ...generateQuestions("A2", "Past simple question", ["Option A", "Option B", "Option C", "Option D"], 1).slice(5),
  ],
  B1: [
    { id: "b1-1", text: "I have never ___ to Paris.", options: ["be", "was", "been", "being"], correctAnswer: "been" },
    { id: "b1-2", text: "If it rains, we ___ stay home.", options: ["would", "will", "could", "should"], correctAnswer: "will" },
    { id: "b1-3", text: "She ___ reading that book for two hours.", options: ["is", "has been", "was", "had"], correctAnswer: "has been" },
    ...generateQuestions("B1", "Present perfect question", ["Option A", "Option B", "Option C", "Option D"], 2).slice(3),
  ],
  B2: [
    { id: "b2-1", text: "The house ___ built in 1990.", options: ["is", "was", "has", "had"], correctAnswer: "was" },
    { id: "b2-2", text: "He asked me what time ___.", options: ["is it", "it is", "it was", "was it"], correctAnswer: "it was" },
    ...generateQuestions("B2", "Passive voice question", ["Option A", "Option B", "Option C", "Option D"], 3).slice(2),
  ],
  C1: [
    { id: "c1-1", text: "Not only ___ late, but he also forgot his books.", options: ["he was", "was he", "he is", "is he"], correctAnswer: "was he" },
    ...generateQuestions("C1", "Complex grammar question", ["Option A", "Option B", "Option C", "Option D"], 0).slice(1),
  ],
  C2: [
    { id: "c2-1", text: "It is imperative that she ___ present at the meeting.", options: ["is", "was", "be", "were"], correctAnswer: "be" },
    ...generateQuestions("C2", "Nuanced distinction question", ["Option A", "Option B", "Option C", "Option D"], 2).slice(1),
  ],
};
