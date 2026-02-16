import { create } from 'zustand';
import type { Answer } from '../types/questionnaire';

interface QuestionnaireState {
    answers: Record<string, string | boolean | string[]>;
    currentQuestionIndex: number;
    isSubmitted: boolean;

    setAnswer: (answer: Answer) => void;
    nextQuestion: () => void;
    prevQuestion: () => void;
    setQuestionIndex: (index: number) => void;
    submitQuestionnaire: () => void;
    reset: () => void;
    clearAnswers: () => void;
}

export const useQuestionnaireStore = create<QuestionnaireState>((set) => ({
    answers: {},
    currentQuestionIndex: 0,
    isSubmitted: false,

    setAnswer: ({ questionId, value }) => set((state) => ({
        answers: { ...state.answers, [questionId]: value }
    })),

    nextQuestion: () => set((state) => ({
        currentQuestionIndex: state.currentQuestionIndex + 1
    })),

    prevQuestion: () => set((state) => ({
        currentQuestionIndex: Math.max(0, state.currentQuestionIndex - 1)
    })),

    setQuestionIndex: (index) => set({
        currentQuestionIndex: index,
        isSubmitted: false // Re-open for editing if navigation occurs
    }),

    submitQuestionnaire: () => set({
        isSubmitted: true
    }),

    reset: () => set({
        answers: {},
        currentQuestionIndex: 0,
        isSubmitted: false
    }),

    clearAnswers: () => set({
        answers: {}
    })
}));
