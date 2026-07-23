import type { AssessmentResult, Lead } from '@/types/assessment';
import { ASSESSMENT_DATA } from '@/data/assessment-data';
import { SITE_CONFIG } from '@/data/site-config';

export function buildWhatsAppText(lead: Lead, result: AssessmentResult): string {
  const pillarLines = ASSESSMENT_DATA.map(
    (p) => `• ${p.shortName}: ${result.pillarScores[p.id].percentage}%`,
  );
  return [
    `Olá, IAgentics! Acabei de fazer o diagnóstico do IA Spend Lab e quero falar com um especialista.`,
    ``,
    `🏢 Empresa: ${lead.company}`,
    `👤 ${lead.name} — ${lead.role}`,
    `📊 Maturidade em IA: ${result.level.label} (${result.totalPercentage}%)`,
    ``,
    `Dimensões:`,
    ...pillarLines,
  ].join('\n');
}

export function buildWhatsAppURL(lead: Lead, result: AssessmentResult): string {
  const text = buildWhatsAppText(lead, result);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
