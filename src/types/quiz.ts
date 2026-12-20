export type GameState = "start" | "playing" | "end";

export type AnswerStatus = "idle" | "correct" | "incorrect";
export type ChallengeType = "multiple-choice" | "minigame";

export type OptionLetter = "A" | "B" | "C" | "D";

export interface QuestionOption {
  id: OptionLetter;
  text: string;
}

export interface QuestionDiary {
  title: string;
  text: string;
}

export interface QuestionCodeBlock {
  label: string;
  content: string;
}

export interface QuestionFeedback {
  correct: string;
  incorrect: string;
}

export interface QuizQuestion {
  id: number;
  type: "multiple-choice";
  topic: string;
  title: string;
  diary: QuestionDiary;
  conceptTitle: string;
  context: string;
  promptIntro?: string;
  codeBlock?: QuestionCodeBlock;
  question: string;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption];
  correctOptionId: OptionLetter;
  hint: string;
  feedback: QuestionFeedback;
  points: number;
}

export interface QuestionAnswerResult {
  questionId: number;
  selectedOptionId: OptionLetter;
  isCorrect: boolean;
  earnedPoints: number;
}
