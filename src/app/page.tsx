'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader';
import { useAssessmentStore, TOTAL_ASSESSMENT_QUESTIONS } from '@/store/assessment-store';
import { ASSESSMENT_DATA } from '@/data/assessment-data';
import { SITE_CONFIG } from '@/data/site-config';
import { Icon, type IconName } from '@/components/Icon';

const PROBLEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'alert-triangle', title: 'IA sem controle', text: 'Áreas de negócio adotam IA por conta própria, fora do radar de TI e do compliance.' },
  { icon: 'layers', title: 'Ferramentas que se multiplicam', text: 'Licenças e assinaturas duplicadas, contratadas sem critério nem visão de custo.' },
  { icon: 'ban', title: 'Pilotos que não escalam', text: 'POCs que impressionam na demo, mas nunca chegam à operação.' },
  { icon: 'clock', title: 'TI sem braço para governar', text: 'O time de TI sustenta o core do negócio e governar IA nas áreas não cabe no backlog.' },
  { icon: 'lock', title: 'Risco de dados e compliance', text: 'Informação sensível circulando em ferramentas sem contrato nem política de uso.' },
  { icon: 'trending-down', title: 'Investimento sem ROI visível', text: 'Gasto crescente com IA, sem indicadores de adoção e retorno para reportar ao board.' },
];

const JOURNEY = [
  { step: 1, title: 'Diagnose & Maturidade', text: 'Entrevistas, questionários e visão estratégica do negócio' },
  { step: 2, title: 'Design & Mapeamento', text: 'Fluxos, procedimentos, desperdícios e cultura' },
  { step: 3, title: 'Transformação Digital', text: 'Dados, repositórios, modelos estatísticos e novos processos' },
  { step: 4, title: 'AI First', text: 'Automação, mentoria, assistências e formação' },
];

const DELIVERABLES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'award', title: 'Nível de maturidade', text: 'Sua posição entre Inicial, Emergente, Estruturado e Líder' },
  { icon: 'target', title: 'Radar em 6 dimensões', text: 'Visão gráfica de estratégia, dados, pessoas, ética, processos e valor' },
  { icon: 'lightbulb', title: 'Recomendações práticas', text: 'Por onde começar, com base nas suas dimensões mais frágeis' },
  { icon: 'file-text', title: 'Relatório em PDF', text: 'Documento do resultado pronto para compartilhar internamente' },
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
    <div className="relative min-h-screen bg-brand-cream">
      <AppHeader />

      {/* Hero — metáfora do iceberg: o que você vê vs. onde a IA pode te levar */}
      <section className="relative overflow-hidden">
        {/* topo claro */}
        <div className="bg-gradient-sky">
          <div className="mx-auto max-w-4xl px-4 pt-16 text-center sm:px-6 sm:pt-20">
            <span className="inline-block rounded-full border border-brand-blue/30 bg-brand-paper/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue-deep">
              Diagnóstico gratuito
            </span>
            <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.25em] text-brand-muted">
              O que você vê hoje
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.05] text-brand-ink sm:text-6xl">
              Uso solto de IA,
              <br />
              sem método nem retorno.
            </h1>
          </div>
        </div>

        {/* faixa profunda — "onde a IA pode te levar" */}
        <div className="bg-gradient-deep">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-4 py-16 text-center sm:px-6 sm:py-20">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-brand-blue-bright">
              Onde a IA pode te levar
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl">
              IA gerando{' '}
              <span className="bg-gradient-brand bg-clip-text text-transparent">resultado real</span>
              <br />
              para o negócio.
            </h2>
            <p className="max-w-2xl text-lg text-slate-300">
              Descubra em minutos o nível de maturidade em IA da sua empresa — baseado nos modelos de
              Gartner, Microsoft, IBM, FGV e ANIA — e receba um plano visual de por onde começar.
            </p>

            {hasCompleted ? (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => router.push('/resultado')}
                  className="glow-blue rounded-full bg-brand-blue px-7 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
                >
                  Ver meu resultado
                </button>
                <button
                  type="button"
                  onClick={handleStart}
                  className="rounded-full border border-white/25 px-6 py-4 text-sm font-medium text-white hover:bg-white/10"
                >
                  Refazer diagnóstico
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="glow-blue rounded-full bg-brand-blue px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
                >
                  {hasInProgress ? 'Continuar meu diagnóstico →' : 'Fazer o diagnóstico gratuito →'}
                </button>
                <span className="text-sm text-slate-400">
                  {TOTAL_ASSESSMENT_QUESTIONS} perguntas · ~7 minutos · resultado imediato
                </span>
              </div>
            )}

            {hasInProgress && !hasCompleted && (
              <span className="text-xs text-brand-blue-bright">
                Você tem um diagnóstico em andamento ({Object.keys(answers).length} de{' '}
                {TOTAL_ASSESSMENT_QUESTIONS} respondidas)
              </span>
            )}
          </div>
        </div>
      </section>

      {/* O problema */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue-deep">
          O problema
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
          A IA já entrou na sua empresa. A pergunta é: com ou sem controle?
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div
              key={p.title}
              className="glow-tile rounded-2xl border border-brand-border-cool bg-gradient-tile p-6 transition hover:-translate-y-1"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-sky text-brand-blue-deep">
                <Icon name={p.icon} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-brand-ink">{p.title}</h3>
              <p className="mt-1.5 text-sm text-brand-text">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* A jornada — caminho luminoso até o AI First */}
      <section className="border-y border-brand-border bg-gradient-sky">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue-deep">
            Contexto
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
            IA é uma etapa da jornada digital — não um atalho.
          </h2>
          <p className="mt-3 max-w-2xl text-brand-text">
            O diagnóstico identifica onde sua empresa está nessa jornada e o IA Spend Lab conduz cada
            área até o <strong className="text-brand-blue-deep">AI First</strong> com segurança e
            governança.
          </p>
          <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* linha do caminho */}
            <div
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-1 rounded-full bg-gradient-brand opacity-60 lg:block"
              aria-hidden
            />
            {JOURNEY.map((j) => (
              <li key={j.step} className="relative flex flex-col gap-2">
                <span className="glow-tile flex h-12 w-12 items-center justify-center rounded-full bg-gradient-blue font-display text-lg font-bold text-white">
                  {j.step}
                </span>
                <h3 className="mt-1 font-display font-bold text-brand-ink">{j.title}</h3>
                <p className="text-sm text-brand-text">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* O que você recebe */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue-deep">
          O que você recebe
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
          Um diagnóstico concreto, não só uma pontuação
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERABLES.map((d) => (
            <div
              key={d.title}
              className="glow-tile rounded-2xl border border-brand-border-cool bg-brand-paper p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-sky text-brand-blue-deep">
                <Icon name={d.icon} />
              </span>
              <h3 className="mt-3 font-display font-bold text-brand-ink">{d.title}</h3>
              <p className="mt-1.5 text-sm text-brand-text">{d.text}</p>
            </div>
          ))}
        </div>

        {/* As 6 dimensões */}
        <div className="mt-14 rounded-2xl border border-brand-border-cool bg-gradient-tile p-6 sm:p-8">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brand-muted">
            As 6 dimensões avaliadas
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ASSESSMENT_DATA.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky text-brand-blue-deep">
                  <Icon name={p.icon} />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-brand-ink">{p.shortName}</p>
                  <p className="text-xs text-brand-muted">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final — faixa profunda estilo "caminho" */}
      {!hasCompleted && (
        <section className="px-4 pb-16 sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-3xl bg-gradient-deep p-10 text-center sm:p-14">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Se você ainda não tem um caminho,
              <br />
              o diagnóstico é o primeiro passo.
            </h2>
            <p className="max-w-xl text-slate-300">
              Da experimentação ao impacto, com segurança e velocidade.
            </p>
            <button
              type="button"
              onClick={handleStart}
              className="glow-blue rounded-full bg-brand-blue px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
            >
              Começar meu diagnóstico →
            </button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-brand-border bg-brand-cream-2">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-brand-muted sm:flex-row sm:px-6">
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-blue-deep"
          >
            @iagentics · seu parceiro de automação
          </a>
          <a
            href={SITE_CONFIG.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-blue-deep"
          >
            www.iagentics.com.br
          </a>
        </div>
      </footer>
    </div>
  );
}
