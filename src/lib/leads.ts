import type { AssessmentResult, Lead } from '@/types/assessment';
import { summarizeResult } from '@/lib/email';

/**
 * Notifica a equipe IAgentics por e-mail.
 * Chamada em dois momentos:
 *  - no cadastro (antes das perguntas), sem `result`
 *  - na conclusão do diagnóstico, com `result` e o PDF em anexo
 * Falhas nunca bloqueiam o fluxo do usuário — apenas registram no console.
 */
export async function saveLead(
  lead: Lead,
  result?: AssessmentResult,
  pdf?: { base64: string; filename: string },
): Promise<void> {
  const payload = {
    lead,
    result: result ? summarizeResult(result) : null,
    pdfBase64: pdf?.base64 ?? null,
    pdfFilename: pdf?.filename ?? null,
  };

  try {
    const res = await fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok && res.status !== 202) {
      console.error('[IA Spend Lab] Notificação falhou:', res.status);
    }
  } catch (err) {
    console.error('[IA Spend Lab] Erro ao notificar:', err);
  }
}
