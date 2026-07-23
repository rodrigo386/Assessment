'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader';
import { useAssessmentStore, TOTAL_ASSESSMENT_QUESTIONS } from '@/store/assessment-store';
import { ASSESSMENT_DATA } from '@/data/assessment-data';
import { SITE_CONFIG } from '@/data/site-config';

const PROBLEMS = [
  { icon: '⚠️', title: 'IA sem controle', text: 'Áreas de negócio adotam IA por conta própria, fora do radar de TI e do compliance.' },
  { icon: '🧩', title: 'Ferramentas que se multiplicam', text: 'Licenças e assinaturas duplicadas, contratadas sem critério nem visão de custo.' },
  { icon: '🚫', title: 'Pilotos que não escalam', text: 'POCs que impressionam na demo, mas nunca chegam à operação.' },
  { icon: '⏱️', title: 'TI sem braço para governar', text: 'O time de TI sustenta o core do negócio e governar IA nas áreas não cabe no backlog.' },
  { icon: '🛡️', title: 'Risco de dados e compliance', text: 'Informação sensível circulando em ferramentas sem contrato nem política de uso.' },
  { icon: '📉', title: 'Investimento sem ROI visível', text: 'Gasto crescente com IA, sem indicadores de adoção e retorno para reportar ao board.' },
];

const JOURNEY = [
  { step: 1, title: 'Diagnose & Maturidade', text: 'Entrevistas, questionários e visão estratégica do negócio' },
  { step: 2, title: 'Design & Mapeamento', text: 'Fluxos, procedimentos, desperdícios e cultura' },
  { step: 3, title: 'Transformação Digital', text: 'Dados, repositórios, modelos estatísticos e novos processos' },
  { step: 4, title: 'AI First', text: 'Automação, mentoria, assistências e formação' },
];

const DELIVERABLES = [
  { icon: '🏆', title: 'Nível de maturidade', text: 'Sua posição entre Inicial, Emergente, Estruturado e Líder' },
  { icon: '🎯', title: 'Radar em 6 dimensões', text: 'Visão gráfica de estratégia, dados, pessoas, ética, processos e valor' },
  { icon: '💡', title: 'Recomendações práticas', text: 'Por onde começar, com base nas suas dimensões mais frágeis' },
  { icon: '📄', title: 'Relatório em PDF', text: 'Documento do resultado pronto para compartilhar internamente' },
];

export default function HomePage() {
  const router = useRouter();
  const isComplete = useAssessmentStore((s) => s.isComplete);
  const answers = useAssessmentStore((s) => s.answers);
  const reset = useAssessmentStore((s) => s.reset);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  const hasInProgress = hydrated && !isComplete && Object.keys(answers).length > 0;
  const hasCompleted = hydrated && isComplete;

  function handleStart() {
    if (hasCompleted) {
      reset();
    }
    router.push('/diagnostico');
  }

  return (
    <div className="relative min-h-screen bg-brand-dark">
      <AppHeader />

      {/* Hero */}
      <section className="bg-gradient-hero">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-cyan">
            Diagnóstico gratuito · IA Spend Lab
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Menos experimentos soltos.
            <br />
            Mais IA gerando{' '}
            <span className="bg-gradient-accent bg-clip-text text-transparent">resultado real</span>{' '}
            para o negócio.
          </h1>
          <div className="h-1 w-16 rounded-full bg-gradient-accent" />
          <p className="max-w-2xl text-lg text-brand-muted">
            Descubra em minutos o nível de maturidade em IA da sua empresa — baseado nos modelos de
            Gartner, Microsoft, IBM, FGV e ANIA — e receba um plano visual de por onde começar.
          </p>

          {hasCompleted && (
            <div className="w-full rounded-lg border border-brand-cyan/40 bg-brand-cyan/10 p-4">
              <p className="text-sm text-white">Você já tem um diagnóstico completo.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => router.push('/resultado')}
                  className="rounded-md bg-brand-cyan px-4 py-2 text-sm font-semibold text-brand-dark hover:bg-brand-cyan-light"
                >
                  Ver meu resultado
                </button>
                <button
                  type="button"
                  onClick={handleStart}
                  className="rounded-md border border-brand-border px-4 py-2 text-sm text-brand-text hover:bg-brand-surface"
                >
                  Refazer diagnóstico
                </button>
              </div>
            </div>
          )}

          {hasInProgress && (
            <button
              type="button"
              onClick={() => router.push('/diagnostico')}
              className="w-full rounded-lg border border-brand-cyan/40 bg-brand-cyan/10 p-4 text-left text-sm text-white hover:bg-brand-cyan/20"
            >
              ⏵ Retomar diagnóstico em andamento ({Object.keys(answers).length} de{' '}
              {TOTAL_ASSESSMENT_QUESTIONS} respondidas)
            </button>
          )}

          {!hasCompleted && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleStart}
                className="rounded-lg bg-brand-cyan px-8 py-4 text-base font-semibold text-brand-dark shadow-lg shadow-brand-cyan/20 transition hover:bg-brand-cyan-light"
              >
                {hasInProgress ? 'Começar de novo →' : 'Fazer o diagnóstico gratuito →'}
              </button>
              <span className="text-sm text-brand-muted">
                {TOTAL_ASSESSMENT_QUESTIONS} perguntas · ~7 minutos · resultado imediato
              </span>
            </div>
          )}
        </div>
      </section>

      {/* O problema */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-cyan">
          O problema
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white">
          A IA já entrou na sua empresa. A pergunta é: com ou sem controle?
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-brand-border bg-brand-surface p-5 transition hover:border-brand-cyan/50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-cyan/15 text-lg">
                {p.icon}
              </span>
              <h3 className="mt-3 font-semibold text-white">{p.title}</h3>
              <p className="mt-1 text-sm text-brand-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* A jornada */}
      <section className="border-y border-brand-border bg-brand-surface/40">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-cyan">
            Contexto
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">
            IA é uma etapa da jornada digital — não um atalho.
          </h2>
          <p className="mt-3 max-w-2xl text-brand-muted">
            O diagnóstico identifica onde sua empresa está nessa jornada e o IA Spend Lab conduz
            cada área até o <strong className="text-brand-cyan">AI First</strong> com segurança e
            governança.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((j) => (
              <li key={j.step} className="flex flex-col gap-2">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: `rgba(0, 174, 239, ${0.35 + j.step * 0.16})` }}
                >
                  {j.step}
                </span>
                <h3 className="font-semibold italic text-white">{j.title}</h3>
                <p className="text-sm text-brand-muted">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* O que você recebe */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-cyan">
          O que você recebe
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white">
          Um diagnóstico concreto, não só uma pontuação
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERABLES.map((d) => (
            <div key={d.title} className="rounded-xl border border-brand-border bg-brand-surface p-5">
              <span className="text-2xl">{d.icon}</span>
              <h3 className="mt-2 font-semibold text-white">{d.title}</h3>
              <p className="mt-1 text-sm text-brand-muted">{d.text}</p>
            </div>
          ))}
        </div>

        {/* As 6 dimensões */}
        <div className="mt-12 rounded-xl border border-brand-border bg-gradient-card p-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted">
            As 6 dimensões avaliadas
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ASSESSMENT_DATA.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-xl">{p.icon}</span>
                <div>
                  <p className="text-sm font-medium text-white">{p.shortName}</p>
                  <p className="text-xs text-brand-muted">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA final */}
        {!hasCompleted && (
          <div className="mt-12 flex flex-col items-center gap-4 rounded-xl border border-brand-cyan/40 bg-gradient-hero p-10 text-center">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Da experimentação ao impacto, com segurança e velocidade.
            </h2>
            <button
              type="button"
              onClick={handleStart}
              className="rounded-lg bg-brand-cyan px-8 py-4 text-base font-semibold text-brand-dark shadow-lg shadow-brand-cyan/20 transition hover:bg-brand-cyan-light"
            >
              Começar meu diagnóstico →
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-border">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-brand-muted sm:flex-row sm:px-6">
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-cyan"
          >
            📷 iagentics | seu parceiro de automação
          </a>
          <span>{SITE_CONFIG.tagline}</span>
        </div>
      </footer>
    </div>
  );
}
