export type QuestionType = 'yes_no' | 'single_choice' | 'multi_choice' | 'text' | 'section_intro';

export interface Question {
    id: string;
    question: string;
    type: QuestionType;
    is_answered: boolean;
    required: boolean;
    options?: string[]; // Only for 'single_choice' and 'multi_choice'
    backgroundImage?: string;
    headerText?: string;
    allow_override?: boolean;
}

export interface Answer {
    questionId: string;
    value: string | boolean | string[];
}

export interface QuestionnaireState {
    answers: Record<string, string | boolean>;
    currentQuestionIndex: number;
    isSubmitted: boolean;
}
