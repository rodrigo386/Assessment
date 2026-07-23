import type { AssessmentResult, Lead } from '@/types/assessment';

// Captura de lead — MOCK.
// TODO: quando o backend for definido (Supabase, webhook, CRM), trocar o corpo
// desta função por um POST para a API mantendo a mesma assinatura.
// O restante do app não precisa mudar.
export async function saveLead(lead: Lead, result: AssessmentResult): Promise<void> {
  const payload = {
    lead,
    result: {
      totalScore: result.totalScore,
      totalMax: result.totalMax,
      totalPercentage: result.totalPercentage,
      level: result.level.id,
      pillars: Object.fromEntries(
        Object.entries(result.pillarScores).map(([id, s]) => [id, s.percentage]),
      ),
    },
  };
  // Por ora apenas registra no console para inspeção durante o desenvolvimento.
  console.info('[IA Spend Lab] Lead capturado (mock):', payload);
}
