import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Answer, Lead, ScoreValue } from '@/types/assessment';
import { ALL_QUESTIONS } from '@/data/assessment-data';

interface AssessmentState {
  lead: Lead | null;
  answers: Record<string, Answer>;
  currentQuestionIndex: number;
  isComplete: boolean;

  setLead: (lead: Lead) => void;
  setAnswer: (questionId: string, score: ScoreValue) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  completeAssessment: () => void;
  reset: () => void;
}

const TOTAL_QUESTIONS = ALL_QUESTIONS.length; // 24

export const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set, get) => ({
      lead: null,
      answers: {},
      currentQuestionIndex: 0,
      isComplete: false,

      setLead: (lead) => set({ lead }),

      setAnswer: (questionId, score) =>
        set((state) => ({
          answers: {
            ...state.answers,
            [questionId]: { questionId, score },
          },
        })),

      goToQuestion: (index) => {
        if (index < 0 || index >= TOTAL_QUESTIONS) return;
        set({ currentQuestionIndex: index });
      },

      nextQuestion: () => {
        const { currentQuestionIndex } = get();
        if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
          set({ currentQuestionIndex: currentQuestionIndex + 1 });
        }
      },

      previousQuestion: () => {
        const { currentQuestionIndex } = get();
        if (currentQuestionIndex > 0) {
          set({ currentQuestionIndex: currentQuestionIndex - 1 });
        }
      },

      completeAssessment: () => set({ isComplete: true }),

      reset: () => set({
        lead: null,
        answers: {},
        currentQuestionIndex: 0,
        isComplete: false,
      }),

    }),
    {
      name: 'iagentics-ia-spend-lab-v1',
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? window.localStorage : (undefined as unknown as Storage))),
      partialize: (state) => ({
        lead: state.lead,
        answers: state.answers,
        currentQuestionIndex: state.currentQuestionIndex,
        isComplete: state.isComplete,
      }),
    },
  ),
);

export const TOTAL_ASSESSMENT_QUESTIONS = TOTAL_QUESTIONS;
