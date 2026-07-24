'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AppHeader } from '@/components/AppHeader';
import { LeadForm } from '@/components/LeadForm';
import { Icon } from '@/components/Icon';
import { useAssessmentStore, TOTAL_ASSESSMENT_QUESTIONS } from '@/store/assessment-store';
import { saveLead } from '@/lib/leads';
import type { Lead } from '@/types/assessment';

const BENEFITS = [
  'Nível de maturidade em IA (Inicial → Líder)',
  'Radar visual das 6 dimensões',
  'Recomendações práticas de por onde começar',
  'Relatório em PDF para compartilhar',
];

export default function CadastroPage() {
  const router = useRouter();
  const setLead = useAssessmentStore((s) => s.setLead);
  const isComplete = useAssessmentStore((s) => s.isComplete);
  const [submitting, setSubmitting] = useState(false);

  // Se já concluiu, vai direto ao resultado
  useEffect(() => {
    if (isComplete) router.replace('/resultado');
  }, [isComplete, router]);

  async function handleSubmit(lead: Lead) {
    setSubmitting(true);
    try {
      await saveLead(lead); // registra o lead já no cadastro (antes das perguntas)
    } catch (err) {
      // Falha no registro não pode bloquear o início do diagnóstico
      console.error('Falha ao registrar lead:', err);
    } finally {
      setLead(lead);
      setSubmitting(false);
      router.push('/diagnostico');
    }
  }

  return (
    <div className="min-h-screen bg-brand-paper">
      <AppHeader />
      <main className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
        {/* Coluna de contexto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-muted">
            Diagnóstico gratuito · {TOTAL_ASSESSMENT_QUESTIONS} perguntas · ~7 minutos
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-brand-ink sm:text-5xl">
            Falta só um passo para
            <br />
            começar seu <span className="hl-blue">diagnóstico</span>.
          </h1>
          <p className="max-w-md leading-relaxed text-brand-muted">
            Preencha seus dados para personalizar o relatório e receber o resultado no seu e-mail.
            Depois é só responder às perguntas — o resultado aparece na hora.
          </p>
          <ul className="flex flex-col gap-3">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm text-brand-text">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-sky text-brand-blue">
                  <Icon name="check-circle" className="h-4 w-4" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Formulário */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glow-tile rounded-3xl bg-brand-paper p-6 sm:p-8"
        >
          <h2 className="font-display text-lg font-bold text-brand-ink">Seus dados</h2>
          <p className="mt-1 text-sm text-brand-muted">
            Usamos apenas para enviar seu resultado e materiais do IA Spend Lab.
          </p>
          <div className="mt-5">
            <LeadForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Começar o diagnóstico →" />
          </div>
        </motion.div>
      </main>
    </div>
  );
}
