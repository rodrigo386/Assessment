'use client';

import { useCallback, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AppHeader } from '@/components/AppHeader';
import { ProgressBar } from '@/components/ProgressBar';
import { QuestionCard } from '@/components/QuestionCard';
import { WizardNav } from '@/components/WizardNav';
import { useAssessmentStore, TOTAL_ASSESSMENT_QUESTIONS } from '@/store/assessment-store';
import { ALL_QUESTIONS, getPillarById } from '@/data/assessment-data';
import { Icon } from '@/components/Icon';
import { computeResult } from '@/lib/calculations';
import { saveLead } from '@/lib/leads';
import type { ScoreValue } from '@/types/assessment';

const SCORE_VALUES: ScoreValue[] = [0, 1, 2, 3];

export default function DiagnosticoPage() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const lead = useAssessmentStore((s) => s.lead);
  const isComplete = useAssessmentStore((s) => s.isComplete);
  const answers = useAssessmentStore((s) => s.answers);
  const currentIndex = useAssessmentStore((s) => s.currentQuestionIndex);
  const setAnswer = useAssessmentStore((s) => s.setAnswer);
  const nextQuestion = useAssessmentStore((s) => s.nextQuestion);
  const previousQuestion = useAssessmentStore((s) => s.previousQuestion);
  const completeAssessment = useAssessmentStore((s) => s.completeAssessment);

  // Route guards — sem cadastro não há perguntas; concluídos vão ao resultado
  useEffect(() => {
    if (isComplete) {
      router.replace('/resultado');
    } else if (!lead) {
      router.replace('/cadastro');
    }
  }, [isComplete, lead, router]);

  const currentQuestion = ALL_QUESTIONS[currentIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const pillar = currentQuestion ? getPillarById(currentQuestion.pillarId) : undefined;
  const isLast = currentIndex === TOTAL_ASSESSMENT_QUESTIONS - 1;
  const hasScore = currentAnswer !== undefined;
  const canGoForward = hasScore;

  const handleSelect = useCallback(
    (score: ScoreValue) => {
      if (!currentQuestion) return;
      setAnswer(currentQuestion.id, score);
    },
    [currentQuestion, setAnswer],
  );

  const handleNext = useCallback(() => {
    if (!canGoForward) return;
    if (isLast) {
      completeAssessment();
      // Atualiza o lead (já registrado no cadastro) com o resultado final.
      // A resposta da última pergunta já está em `answers` (canGoForward exige score).
      if (lead) {
        void saveLead(lead, computeResult(answers)).catch((err) =>
          console.error('Falha ao registrar resultado:', err),
        );
      }
      router.push('/resultado');
    } else {
      nextQuestion();
    }
  }, [canGoForward, isLast, completeAssessment, nextQuestion, router, lead, answers]);

  // Keyboard: ←/→ between options, Enter advances if valid, Esc goes back
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!currentQuestion) return;

      if (e.key === 'Enter' && canGoForward) {
        e.preventDefault();
        handleNext();
        return;
      }
      if (e.key === 'Escape' && currentIndex > 0) {
        previousQuestion();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const currentScore = currentAnswer?.score;
        const currentPos = currentScore === undefined ? -1 : SCORE_VALUES.indexOf(currentScore);
        const delta = e.key === 'ArrowLeft' ? -1 : 1;
        const nextPos = Math.max(0, Math.min(SCORE_VALUES.length - 1, currentPos + delta));
        const nextScore = SCORE_VALUES[nextPos];
        if (nextScore !== currentScore) {
          handleSelect(nextScore);
        }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentQuestion, currentIndex, currentAnswer, canGoForward, handleNext, handleSelect, previousQuestion]);

  const anim = useMemo(
    () =>
      reduceMotion
        ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
        : { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -30 } },
    [reduceMotion],
  );

  if (!currentQuestion || !pillar || isComplete) {
    return (
      <div className="min-h-screen bg-brand-cream">
        <AppHeader />
        <main className="mx-auto max-w-xl px-4 py-12 text-brand-muted">Carregando…</main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream">
      <AppHeader />
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-8 sm:px-6">
        <ProgressBar
          current={currentIndex + 1}
          total={TOTAL_ASSESSMENT_QUESTIONS}
          pillarName={pillar.shortName}
        />

        <AnimatePresence mode="wait">
          <motion.section
            key={currentQuestion.id}
            initial={anim.initial}
            animate={anim.animate}
            exit={anim.exit}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-widest text-brand-blue-deep">
                <Icon name={pillar.icon} className="h-4 w-4" />
                <span>
                  Dimensão {pillar.number} · {pillar.name}
                </span>
              </div>
              <p className="text-xs text-brand-muted">{pillar.description}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display text-xl font-extrabold leading-snug text-brand-ink sm:text-2xl">
                {currentQuestion.text}
              </h2>
              {currentQuestion.hint && (
                <p className="text-sm text-brand-muted">{currentQuestion.hint}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              {currentQuestion.options.map((opt) => (
                <QuestionCard
                  key={opt.value}
                  option={opt}
                  selected={currentAnswer?.score === opt.value}
                  onSelect={() => handleSelect(opt.value)}
                />
              ))}
            </div>

            <WizardNav
              canGoBack={currentIndex > 0}
              canGoForward={canGoForward}
              isLastQuestion={isLast}
              onBack={previousQuestion}
              onNext={handleNext}
            />
          </motion.section>
        </AnimatePresence>
      </main>
    </div>
  );
}
