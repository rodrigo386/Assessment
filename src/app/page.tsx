'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAssessmentStore, TOTAL_ASSESSMENT_QUESTIONS } from '@/store/assessment-store';
import { ASSESSMENT_DATA } from '@/data/assessment-data';
import { SITE_CONFIG } from '@/data/site-config';
import { Icon, type IconName } from '@/components/Icon';

// Chips coloridos nos ícones — paleta lúdica da referência (azul, roxo, ciano, amarelo, verde, laranja)
const CHIP_STYLES = [
  { bg: '#F0F5FF', fg: '#1463FF' },
  { bg: '#F6F0FF', fg: '#7214FF' },
  { bg: '#DDF8FE', fg: '#0AA8CD' },
  { bg: '#FFF6DA', fg: '#C79A00' },
  { bg: '#E4FBEC', fg: '#1FA556' },
  { bg: '#FFEEE4', fg: '#E05A17' },
];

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
    <div className="relative min-h-screen bg-brand-paper">
      {/* Navbar */}
      <header className="w-full bg-brand-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.webp"
              alt="IAgentics"
              width={148}
              height={37}
              priority
              className="h-8 w-auto object-contain"
            />
            <span className="hidden border-l border-brand-border pl-3 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted sm:inline">
              IA Spend Lab
            </span>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue-deep"
          >
            Fazer diagnóstico
          </button>
        </div>
      </header>

      {/* Hero — central, headline gigante com palavras destacadas */}
      <section className="bg-brand-paper">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
            Diagnóstico gratuito · 7 minutos
          </span>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-brand-ink sm:text-7xl">
            Descubra a <span className="hl-blue">maturidade</span>
            <br />
            em <span className="hl-purple">IA</span> da sua empresa.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-brand-muted">
            24 perguntas, 6 dimensões e um plano visual de por onde começar — baseado nos modelos
            de maturidade de Gartner, Microsoft, IBM, FGV e ANIA.
          </p>

          {hasCompleted ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => router.push('/resultado')}
                className="glow-blue rounded-full bg-brand-blue px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
              >
                Ver meu resultado
              </button>
              <button
                type="button"
                onClick={handleStart}
                className="rounded-full border border-brand-border px-6 py-4 text-sm font-medium text-brand-text hover:bg-brand-cream"
              >
                Refazer diagnóstico
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleStart}
                className="glow-blue rounded-full bg-brand-blue px-9 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
              >
                {hasInProgress ? 'Continuar meu diagnóstico' : 'Começar agora — é grátis'}
              </button>
              <span className="text-sm text-brand-muted">
                Sem cadastro para começar · resultado imediato
              </span>
              {hasInProgress && (
                <span className="font-mono text-xs text-brand-blue">
                  {Object.keys(answers).length} de {TOTAL_ASSESSMENT_QUESTIONS} respondidas
                </span>
              )}
            </div>
          )}

          {/* Mini prévia das dimensões — barra de chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {ASSESSMENT_DATA.map((p, i) => {
              const chip = CHIP_STYLES[i % CHIP_STYLES.length];
              return (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
                  style={{ backgroundColor: chip.bg, color: chip.fg }}
                >
                  <Icon name={p.icon} className="h-3.5 w-3.5" />
                  {p.shortName}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* O problema */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
              O problema
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              IA todo mundo já usa.
              <br />
              <span className="hl-blue">Controle</span>, quase ninguém.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map((p, i) => {
              const chip = CHIP_STYLES[i % CHIP_STYLES.length];
              return (
                <div
                  key={p.title}
                  className="glow-tile rounded-3xl bg-brand-paper p-6 transition hover:-translate-y-1"
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: chip.bg, color: chip.fg }}
                  >
                    <Icon name={p.icon} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{p.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* A jornada */}
      <section className="bg-brand-paper">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
              Contexto
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              Do caos ao <span className="hl-purple">AI First</span>.
            </h2>
            <p className="mt-4 text-brand-muted">
              IA é uma etapa da jornada digital — não um atalho. O diagnóstico mostra onde sua
              empresa está e o IA Spend Lab conduz cada área até o AI First com segurança e
              governança.
            </p>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((j, i) => (
              <li key={j.step} className="glow-tile rounded-3xl bg-brand-paper p-6">
                <span className="font-mono text-xs text-brand-muted">0{j.step}</span>
                <div
                  className="mt-2 h-1 w-10 rounded-full"
                  style={{ backgroundColor: CHIP_STYLES[i % CHIP_STYLES.length].fg }}
                />
                <h3 className="mt-3 font-display font-bold text-brand-ink">{j.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* O que você recebe */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
              O que você recebe
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              Diagnóstico <span className="hl-blue">concreto</span>.
              <br />
              Não só uma pontuação.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERABLES.map((d, i) => {
              const chip = CHIP_STYLES[(i + 1) % CHIP_STYLES.length];
              return (
                <div key={d.title} className="glow-tile rounded-3xl bg-brand-paper p-6">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: chip.bg, color: chip.fg }}
                  >
                    <Icon name={d.icon} />
                  </span>
                  <h3 className="mt-4 font-display font-bold text-brand-ink">{d.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{d.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA final — card navy com glow roxo */}
      <section className="bg-brand-cream px-4 pb-20 sm:px-6">
        <div className="glow-purple mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-gradient-deep px-6 py-16 text-center sm:py-20">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue-bright">
            IA Spend Lab
          </span>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Menos experimentos soltos.
            <br />
            Mais resultado real.
          </h2>
          <p className="max-w-xl text-slate-300">
            Da experimentação ao impacto, com segurança e velocidade. O diagnóstico é o primeiro
            passo — e leva 7 minutos.
          </p>
          <button
            type="button"
            onClick={handleStart}
            className="glow-blue rounded-full bg-brand-blue px-9 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
          >
            {hasCompleted ? 'Refazer diagnóstico' : 'Começar meu diagnóstico'}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-border bg-brand-paper">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-brand-muted sm:flex-row sm:px-6">
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-blue"
          >
            @iagentics · seu parceiro de automação
          </a>
          <span className="font-mono">{SITE_CONFIG.tagline}</span>
          <a
            href={SITE_CONFIG.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-blue"
          >
            www.iagentics.com.br
          </a>
        </div>
      </footer>
    </div>
  );
}
