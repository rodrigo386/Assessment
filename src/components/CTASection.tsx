'use client';

import type { AssessmentResult, Lead } from '@/types/assessment';
import { buildWhatsAppURL } from '@/lib/whatsapp';
import { SITE_CONFIG } from '@/data/site-config';
import { ExportPDFButton } from '@/components/ExportPDFButton';
import { Icon } from '@/components/Icon';

interface CTASectionProps {
  lead: Lead;
  result: AssessmentResult;
}

export function CTASection({ lead, result }: CTASectionProps) {
  const whatsappUrl = buildWhatsAppURL(lead, result);

  return (
    <section className="no-print overflow-hidden rounded-3xl bg-gradient-deep p-6 sm:p-8">
      <h3 className="font-display text-xl font-extrabold text-white">
        Quer transformar esse diagnóstico em um plano de 100 dias?
      </h3>
      <p className="mt-1.5 text-sm text-slate-300">
        O IA Spend Lab conduz sua empresa do diagnóstico ao AI First — com método, governança e
        casos priorizados pelo retorno que geram.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1fb855]"
        >
          <Icon name="message-circle" className="h-4 w-4" /> Falar com um especialista
        </a>
        <a
          href={SITE_CONFIG.schedulingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glow-blue inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue-deep"
        >
          <Icon name="calendar" className="h-4 w-4" /> Agendar uma conversa
        </a>
        <ExportPDFButton lead={lead} />
      </div>
    </section>
  );
}
