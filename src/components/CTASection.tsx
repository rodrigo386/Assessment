'use client';

import type { AssessmentResult, Lead } from '@/types/assessment';
import { buildWhatsAppURL } from '@/lib/whatsapp';
import { SITE_CONFIG } from '@/data/site-config';
import { ExportPDFButton } from '@/components/ExportPDFButton';

interface CTASectionProps {
  lead: Lead;
  result: AssessmentResult;
}

export function CTASection({ lead, result }: CTASectionProps) {
  const whatsappUrl = buildWhatsAppURL(lead, result);

  return (
    <section className="no-print rounded-xl border border-brand-cyan/40 bg-gradient-card p-6">
      <h3 className="text-lg font-bold text-white">
        Quer transformar esse diagnóstico em um plano de 100 dias?
      </h3>
      <p className="mt-1 text-sm text-brand-muted">
        O IA Spend Lab conduz sua empresa do diagnóstico ao AI First — com método,
        governança e casos priorizados pelo retorno que geram.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1fb855]"
        >
          <span>💬</span> Falar com um especialista
        </a>
        <a
          href={SITE_CONFIG.schedulingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-cyan px-5 py-3 text-sm font-semibold text-brand-dark shadow-lg hover:bg-brand-cyan-light"
        >
          <span>📅</span> Agendar uma conversa
        </a>
        <ExportPDFButton lead={lead} />
      </div>
    </section>
  );
}
