export type FootballRound = {
  id: number;
  title: string;
  questions: {
    id: string;
    text: string;
    options: string[];
    correctAnswer: string;
  }[];
};

const generateFootballQuestions = (round: number): FootballRound["questions"] => {
  return Array.from({ length: 10 }, (_, i) => ({
    id: `fb-r${round}-${i + 1}`,
    text: `Football trivia question ${i + 1} for Round ${round}?`,
    options: ["Messi", "Ronaldo", "Pele", "Maradona"],
    correctAnswer: "Messi",
  }));
};

export const footballData: FootballRound[] = [
  {
    id: 1,
    title: "Round 1: The Legends",
    questions: [
      { id: "fb-r1-1", text: "Who won the FIFA World Cup in 2022?", options: ["France", "Brazil", "Argentina", "Germany"], correctAnswer: "Argentina" },
      { id: "fb-r1-2", text: "Which player has won the most Ballon d'Or awards?", options: ["Cristiano Ronaldo", "Lionel Messi", "Johan Cruyff", "Michel Platini"], correctAnswer: "Lionel Messi" },
      ...generateFootballQuestions(1).slice(2)
    ]
  },
  {
    id: 2,
    title: "Round 2: Tournaments",
    questions: generateFootballQuestions(2)
  },
  {
    id: 3,
    title: "Round 3: Rules & Vocab",
    questions: generateFootballQuestions(3)
  },
  {
    id: 4,
    title: "Round 4: Champions League",
    questions: generateFootballQuestions(4)
  }
];
