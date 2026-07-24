'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useAssessmentStore, TOTAL_ASSESSMENT_QUESTIONS } from '@/store/assessment-store';
import { ASSESSMENT_DATA } from '@/data/assessment-data';
import { SITE_CONFIG } from '@/data/site-config';
import { Icon, type IconName } from '@/components/Icon';
import type { PillarId, PillarScore } from '@/types/assessment';

const RadarChart = dynamic(
  () => import('@/components/RadarChart').then((m) => m.RadarChart),
  { ssr: false, loading: () => <div className="h-[320px] w-full animate-pulse rounded-2xl bg-brand-sky" /> },
);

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

// Dados de exemplo para o radar demonstrativo da seção de features
const DEMO_SCORES: Record<PillarId, PillarScore> = {
  lideranca: { score: 8, max: 12, percentage: 66.7 },
  dados: { score: 5, max: 12, percentage: 41.7 },
  pessoas: { score: 7, max: 12, percentage: 58.3 },
  etica: { score: 4, max: 12, percentage: 33.3 },
  processos: { score: 6, max: 12, percentage: 50 },
  valor: { score: 3, max: 12, percentage: 25 },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const isComplete = useAssessmentStore((s) => s.isComplete);
  const answers = useAssessmentStore((s) => s.answers);
  const lead = useAssessmentStore((s) => s.lead);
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
      router.push('/cadastro');
      return;
    }
    // Cadastro vem antes das perguntas; se já cadastrou e está no meio, retoma
    if (lead && hasInProgress) {
      router.push('/diagnostico');
    } else {
      router.push('/cadastro');
    }
  }

  const float = (delay: number, distance = 10) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' as const, delay },
        };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-paper">
      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-brand-border/60 bg-brand-paper/80 backdrop-blur-md">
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
          <motion.button
            type="button"
            onClick={handleStart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue-deep"
          >
            Fazer diagnóstico
          </motion.button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-brand-paper">
        {/* blobs decorativos */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#7214FF]/10 blur-3xl" />
          <div className="absolute left-[-8%] top-40 h-[380px] w-[380px] rounded-full bg-[#1463FF]/10 blur-3xl" />
          <div className="absolute bottom-0 right-[20%] h-[300px] w-[300px] rounded-full bg-[#21DDFF]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-7 px-4 pt-16 text-center sm:px-6 sm:pt-24">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted"
          >
            Diagnóstico gratuito · 7 minutos
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.05 }}
            className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-brand-ink sm:text-7xl"
          >
            Descubra a <span className="hl-blue">maturidade</span>
            <br />
            em <span className="hl-purple">IA</span> da sua empresa.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-lg leading-relaxed text-brand-muted"
          >
            24 perguntas, 6 dimensões e um plano visual de por onde começar — baseado nos modelos
            de maturidade de Gartner, Microsoft, IBM, FGV e ANIA.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.15 }}>
            {hasCompleted ? (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <motion.button
                  type="button"
                  onClick={() => router.push('/resultado')}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="glow-blue rounded-full bg-brand-blue px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
                >
                  Ver meu resultado
                </motion.button>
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
                <motion.button
                  type="button"
                  onClick={handleStart}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="glow-blue rounded-full bg-brand-blue px-9 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
                >
                  {hasInProgress ? 'Continuar meu diagnóstico' : 'Começar agora — é grátis'}
                </motion.button>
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
          </motion.div>
        </div>

        {/* Mockup do produto — janela de navegador com prévia do diagnóstico */}
        <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-14 sm:px-6">
          {/* chips flutuantes ao redor do mockup */}
          <motion.div
            {...float(0.3, 12)}
            className="absolute -top-2 left-2 z-10 hidden lg:block"
          >
            <span
              className="glow-tile inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
              style={{ backgroundColor: '#F6F0FF', color: '#7214FF' }}
            >
              <Icon name="shield" className="h-3.5 w-3.5" /> Ética & Segurança
            </span>
          </motion.div>
          <motion.div {...float(1.1, 10)} className="absolute right-0 top-8 z-10 hidden lg:block">
            <span
              className="glow-tile inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
              style={{ backgroundColor: '#E4FBEC', color: '#1FA556' }}
            >
              <Icon name="trending-up" className="h-3.5 w-3.5" /> Valor Gerado
            </span>
          </motion.div>
          <motion.div {...float(1.9, 8)} className="absolute -bottom-3 right-16 z-10 hidden lg:block">
            <span
              className="glow-tile inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
              style={{ backgroundColor: '#F0F5FF', color: '#1463FF' }}
            >
              <Icon name="database" className="h-3.5 w-3.5" /> Dados
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glow-purple overflow-hidden rounded-3xl border border-brand-border bg-brand-paper"
          >
            {/* barra do navegador */}
            <div className="flex items-center gap-2 border-b border-brand-border bg-brand-cream px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-[#F87B45]" />
              <span className="h-3 w-3 rounded-full bg-[#FFC933]" />
              <span className="h-3 w-3 rounded-full bg-[#52E282]" />
              <span className="ml-4 hidden rounded-md bg-brand-paper px-3 py-1 font-mono text-[11px] text-brand-muted sm:block">
                iaspendlab.iagentics.com.br/resultado
              </span>
            </div>
            {/* conteúdo do mockup */}
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
              {/* lado esquerdo — resumo do resultado */}
              <div className="flex flex-col gap-5 text-left">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-brand-blue px-4 py-1.5 font-display text-sm font-bold uppercase tracking-wider text-white">
                    Estruturado
                  </span>
                  <span className="font-display text-3xl font-bold text-brand-ink">
                    48<span className="text-lg text-brand-muted">/72</span>
                  </span>
                  <span className="font-display text-xl font-bold text-brand-blue">66.7%</span>
                </div>
                <div className="flex flex-col gap-3">
                  {ASSESSMENT_DATA.slice(0, 4).map((p, i) => {
                    const chip = CHIP_STYLES[i % CHIP_STYLES.length];
                    const pct = DEMO_SCORES[p.id].percentage;
                    return (
                      <div key={p.id} className="flex items-center gap-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                          style={{ backgroundColor: chip.bg, color: chip.fg }}
                        >
                          <Icon name={p.icon} className="h-4 w-4" />
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-brand-ink">{p.shortName}</span>
                            <span className="font-mono text-brand-muted">{pct}%</span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-brand-sky">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ backgroundColor: chip.fg }}
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 1, delay: 0.6 + i * 0.15, ease: 'easeOut' }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="rounded-2xl bg-brand-cream p-4 text-left">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                    Por onde começar
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-text">
                    Defina uma política mínima de uso de IA: o que pode, o que não pode e como
                    reportar problemas.
                  </p>
                </div>
              </div>
              {/* lado direito — radar */}
              <div className="hidden items-center justify-center lg:flex">
                <div className="w-full">
                  <RadarChart pillarScores={DEMO_SCORES} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* faixa "baseado em" */}
          <Reveal className="mt-10 flex flex-col items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted">
              Baseado nos modelos de maturidade de
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-display text-sm font-bold uppercase tracking-wide text-brand-muted/70">
              <span>Gartner</span>
              <span>Microsoft</span>
              <span>IBM</span>
              <span>FGV</span>
              <span>ANIA</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* O problema */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
              O problema
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              IA todo mundo já usa.
              <br />
              <span className="hl-blue">Controle</span>, quase ninguém.
            </h2>
          </Reveal>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {PROBLEMS.map((p, i) => {
              const chip = CHIP_STYLES[i % CHIP_STYLES.length];
              return (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  className="glow-tile rounded-3xl bg-brand-paper p-6"
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: chip.bg, color: chip.fg }}
                  >
                    <Icon name={p.icon} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{p.text}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Feature 1 — radar (texto + visual) */}
      <section className="bg-brand-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
              Visão em 6 dimensões
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              Seu raio-x de IA,
              <br />
              em <span className="hl-blue">um gráfico</span>.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-brand-muted">
              Estratégia, dados, pessoas, ética, processos e valor gerado — cada dimensão avaliada
              por 4 perguntas objetivas, na escala Inexistente → Ocasional → Definido → Integrado.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {ASSESSMENT_DATA.map((p, i) => {
                const chip = CHIP_STYLES[i % CHIP_STYLES.length];
                return (
                  <li key={p.id} className="flex items-center gap-3 text-sm text-brand-text">
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-lg"
                      style={{ backgroundColor: chip.bg, color: chip.fg }}
                    >
                      <Icon name={p.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-semibold text-brand-ink">{p.shortName}</span>
                    <span className="hidden text-brand-muted sm:inline">— {p.description}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal>
            <div className="glow-tile rounded-3xl bg-brand-paper p-6">
              <RadarChart pillarScores={DEMO_SCORES} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature 2 — recomendações (visual + texto, invertido) */}
      <section className="bg-brand-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="flex flex-col gap-4">
              {[
                { n: 1, pillar: 'Valor Gerado', icon: 'trending-up' as IconName, text: 'Defina KPIs para cada iniciativa de IA e meça as horas e o dinheiro que ela economiza.' },
                { n: 2, pillar: 'Ética & Segurança', icon: 'shield' as IconName, text: 'Crie uma política mínima de uso de IA: o que pode, o que não pode e como reportar.' },
                { n: 3, pillar: 'Dados', icon: 'database' as IconName, text: 'Catalogue e limpe as bases mais usadas — dado confiável é o coração da IA.' },
              ].map((r, i) => (
                <motion.div
                  key={r.n}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="glow-tile flex items-start gap-4 rounded-3xl bg-brand-paper p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-blue font-display text-sm font-bold text-white">
                    {r.n}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <Icon name={r.icon} className="h-4 w-4 text-brand-blue" />
                      <span className="font-display text-sm font-bold text-brand-ink">{r.pillar}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-brand-muted">{r.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
              Recomendações práticas
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              Não diz só <span className="hl-purple">onde dói</span>.
              <br />
              Diz por onde começar.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-brand-muted">
              O diagnóstico prioriza as suas 3 dimensões mais frágeis e entrega recomendações
              acionáveis para cada uma — além do relatório em PDF pronto para compartilhar com a
              diretoria.
            </p>
          </Reveal>
        </div>
      </section>

      {/* A jornada */}
      <section className="bg-brand-paper">
        <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
              Contexto
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              Do caos ao <span className="hl-purple">AI First</span>.
            </h2>
            <p className="mt-4 text-brand-muted">
              IA é uma etapa da jornada digital — não um atalho. O diagnóstico mostra onde sua
              empresa está e o IA Spend Lab conduz cada área até o AI First.
            </p>
          </Reveal>
          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {JOURNEY.map((j, i) => (
              <motion.li
                key={j.step}
                variants={fadeUp}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                className="glow-tile rounded-3xl bg-brand-paper p-6"
              >
                <span className="font-mono text-xs text-brand-muted">0{j.step}</span>
                <div
                  className="mt-2 h-1 w-10 rounded-full"
                  style={{ backgroundColor: CHIP_STYLES[i % CHIP_STYLES.length].fg }}
                />
                <h3 className="mt-3 font-display font-bold text-brand-ink">{j.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{j.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* CTA final — card navy com glow roxo */}
      <section className="bg-brand-paper px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="glow-purple relative mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-gradient-deep px-6 py-16 text-center sm:py-20">
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#7214FF]/30 blur-3xl"
              {...float(0.5, 14)}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#1463FF]/30 blur-3xl"
              {...float(1.5, 14)}
            />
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
            <motion.button
              type="button"
              onClick={handleStart}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="glow-blue rounded-full bg-brand-blue px-9 py-4 text-base font-semibold text-white transition hover:bg-brand-blue-deep"
            >
              {hasCompleted ? 'Refazer diagnóstico' : 'Começar meu diagnóstico'}
            </motion.button>
          </div>
        </Reveal>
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
