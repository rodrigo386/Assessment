'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AppHeader } from '@/components/AppHeader';
import { MaturityBadge } from '@/components/MaturityBadge';
import { PillarDetail } from '@/components/PillarDetail';
import { LeadForm } from '@/components/LeadForm';
import { CTASection } from '@/components/CTASection';
import { Icon } from '@/components/Icon';
import { useAssessmentStore } from '@/store/assessment-store';
import { ASSESSMENT_DATA } from '@/data/assessment-data';
import { computeResult } from '@/lib/calculations';
import { saveLead } from '@/lib/leads';
import type { Lead, MaturityLevelId } from '@/types/assessment';

const RadarChart = dynamic(
  () => import('@/components/RadarChart').then((m) => m.RadarChart),
  { ssr: false, loading: () => <div className="h-[320px] w-full animate-pulse rounded-xl bg-brand-sky" /> },
);

const JOURNEY_STAGE: Record<MaturityLevelId, number> = {
  inicial: 1,
  emergente: 2,
  estruturado: 3,
  lider: 4,
};

const JOURNEY_LABELS = ['Diagnose & Maturidade', 'Design & Mapeamento', 'Transformação Digital', 'AI First'];

export default function ResultadoPage() {
  const router = useRouter();
  const lead = useAssessmentStore((s) => s.lead);
  const answers = useAssessmentStore((s) => s.answers);
  const isComplete = useAssessmentStore((s) => s.isComplete);
  const setLead = useAssessmentStore((s) => s.setLead);
  const reset = useAssessmentStore((s) => s.reset);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isComplete) {
      router.replace('/');
    }
  }, [isComplete, router]);

  const result = useMemo(() => {
    if (!isComplete) return null;
    return computeResult(answers);
  }, [answers, isComplete]);

  if (!result) {
    return (
      <div className="min-h-screen bg-brand-cream">
        <AppHeader />
        <main className="mx-auto max-w-xl px-4 py-12 text-brand-muted">Carregando…</main>
      </div>
    );
  }

  // ── Gate de lead: o resultado só é liberado após os dados de contato ──
  if (!lead) {
    async function handleLeadSubmit(newLead: Lead) {
      if (!result) return;
      setSubmitting(true);
      try {
        await saveLead(newLead, result);
      } catch (err) {
        // A captura não pode bloquear a entrega do resultado
        console.error('Falha ao registrar lead:', err);
      } finally {
        setLead(newLead);
        setSubmitting(false);
      }
    }

    return (
      <div className="min-h-screen bg-gradient-sky">
        <AppHeader />
        <main className="mx-auto flex max-w-xl flex-col gap-8 px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-blue text-white">
              <Icon name="check-circle" className="h-7 w-7" />
            </span>
            <h1 className="font-display text-3xl font-extrabold text-brand-ink">
              Seu diagnóstico está pronto!
            </h1>
            <p className="text-brand-text">
              Preencha seus dados para desbloquear o resultado completo: nível de maturidade,
              radar em 6 dimensões, recomendações práticas e relatório em PDF.
            </p>
          </div>
          <div className="glow-tile rounded-2xl border border-brand-border-cool bg-brand-paper p-6">
            <LeadForm onSubmit={handleLeadSubmit} submitting={submitting} />
          </div>
        </main>
      </div>
    );
  }

  const stage = JOURNEY_STAGE[result.level.id];
  const firstName = lead.name.split(' ')[0];

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: 'easeOut' as const },
  });

  function handleNewAssessment() {
    if (confirm('Iniciar um novo diagnóstico? O resultado atual será perdido.')) {
      reset();
      router.push('/');
    }
  }

  return (
    <div className="min-h-screen bg-brand-cream">
      <AppHeader
        right={
          <button
            type="button"
            onClick={handleNewAssessment}
            className="no-print rounded-full border border-brand-border-cool px-3 py-1.5 text-xs text-brand-muted hover:bg-brand-sky"
          >
            + Novo diagnóstico
          </button>
        }
      />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
        <div id="pdf-content" className="flex flex-col gap-6">
          {/* Resumo + nível */}
          <section className="flex flex-col gap-6">
            <motion.div
              data-card
              {...fadeIn(0)}
              className="glow-tile overflow-hidden rounded-2xl bg-gradient-deep p-6 sm:p-8"
            >
              <div className="flex flex-col gap-1 text-xs text-slate-400 sm:flex-row sm:gap-3">
                <span>
                  Diagnóstico de Maturidade em IA ·{' '}
                  <strong className="text-slate-200">{lead.company}</strong>
                </span>
                <span>· {firstName} ({lead.role})</span>
              </div>
              <div className="mt-3 flex flex-wrap items-baseline gap-4">
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-5xl font-extrabold text-white">{result.totalScore}</span>
                  <span className="text-xl text-slate-400">/{result.totalMax}</span>
                </div>
                <div className="font-display text-2xl font-bold text-brand-blue-bright">
                  {result.totalPercentage}%
                </div>
                <MaturityBadge level={result.level} large />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">{result.level.headline}</h2>
              <p className="mt-1 max-w-3xl text-sm text-slate-300">{result.level.description}</p>

              {/* Posição na jornada */}
              <div className="mt-5 flex flex-col gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Sua posição na jornada até o AI First
                </span>
                <div className="flex items-center gap-1">
                  {JOURNEY_LABELS.map((label, i) => (
                    <div key={label} className="flex flex-1 flex-col gap-1">
                      <div
                        className="h-1.5 rounded-full"
                        style={{
                          backgroundColor: i < stage ? '#1463ff' : 'rgba(255,255,255,0.15)',
                        }}
                      />
                      <span
                        className={`hidden text-[10px] sm:block ${
                          i === stage - 1 ? 'font-semibold text-brand-blue-bright' : 'text-slate-400'
                        }`}
                      >
                        {i + 1}. {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                data-card
                {...fadeIn(0.1)}
                className="glow-tile rounded-2xl border border-brand-border-cool bg-brand-paper p-5"
              >
                <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                  Visão por dimensão
                </h3>
                <RadarChart pillarScores={result.pillarScores} />
              </motion.div>

              <motion.div
                data-card
                {...fadeIn(0.2)}
                className="glow-tile flex flex-col gap-5 rounded-2xl border border-brand-border-cool bg-brand-paper p-5"
              >
                <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                  Detalhamento por dimensão
                </h3>
                {ASSESSMENT_DATA.map((pillar) => (
                  <PillarDetail key={pillar.id} pillar={pillar} score={result.pillarScores[pillar.id]} />
                ))}
              </motion.div>
            </div>
          </section>

          {/* Por onde começar */}
          <section>
            <motion.div
              data-card
              {...fadeIn(0.3)}
              className="glow-tile rounded-2xl border border-brand-border-cool bg-brand-paper p-6"
            >
              <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                Por onde começar
              </h3>
              <p className="mt-1 text-sm text-brand-text">
                Recomendações com base nas suas dimensões com maior espaço de evolução:
              </p>
              <div className="mt-4 grid gap-4 lg:grid-cols-3">
                {result.weakestPillars.map((id, i) => {
                  const pillar = ASSESSMENT_DATA.find((p) => p.id === id)!;
                  return (
                    <div key={id} className="rounded-xl border border-brand-border-cool bg-gradient-tile p-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-blue text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <Icon name={pillar.icon} className="h-4 w-4 text-brand-blue-deep" />
                        <span className="font-display text-sm font-semibold text-brand-ink">{pillar.shortName}</span>
                      </div>
                      <p className="mt-2 text-sm text-brand-text">{pillar.recommendation}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </section>
        </div>

        {/* CTA — não vai para o PDF */}
        <motion.div {...fadeIn(0.4)}>
          <CTASection lead={lead} result={result} />
        </motion.div>
      </main>
    </div>
  );
}
