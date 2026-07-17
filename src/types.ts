export interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export type QuestionType = "pilihan-ganda" | "pilihan-ganda-kompleks" | "benar-salah" | "menjodohkan";

export interface StatementItem {
  id: string;
  text: string;
  correctAnswer: boolean; // true for Benar, false for Salah
  userAnswer?: boolean;
}

export interface MatchPairItem {
  id: string;
  leftText: string;
  rightTextOptions: string[];
  correctRightText: string;
  userAnswer?: string;
}

export interface BaseQuestion {
  id: number;
  type: QuestionType;
  difficulty: "mudah" | "sedang" | "sulit";
  stimulus: string;
  questionText: string;
  imageSvg?: string; // Inline SVG to draw diagrams
}

export interface PilihanGandaQuestion extends BaseQuestion {
  type: "pilihan-ganda";
  options: string[];
  correctAnswer: string;
  userAnswer?: string;
}

export interface PilihanGandaKompleksQuestion extends BaseQuestion {
  type: "pilihan-ganda-kompleks";
  options: string[];
  correctAnswers: string[]; // Multiple correct answers
  userAnswers?: string[];
}

export interface BenarSalahQuestion extends BaseQuestion {
  type: "benar-salah";
  statements: StatementItem[];
}

export interface MenjodohkanQuestion extends BaseQuestion {
  type: "menjodohkan";
  pairs: MatchPairItem[];
}

export type QuestionUnion =
  | PilihanGandaQuestion
  | PilihanGandaKompleksQuestion
  | BenarSalahQuestion
  | MenjodohkanQuestion;
