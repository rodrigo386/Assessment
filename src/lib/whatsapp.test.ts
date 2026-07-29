import { describe, it, expect } from 'vitest';
import { buildWhatsAppURL } from '@/lib/whatsapp';
import { computeResult } from '@/lib/calculations';
import { ALL_QUESTIONS } from '@/data/assessment-data';
import type { Answer, Lead } from '@/types/assessment';

describe('WhatsApp CTA', () => {
  it('aponta para o número da IAgentics', () => {
    const answers = Object.fromEntries(
      ALL_QUESTIONS.map((q) => [q.id, { questionId: q.id, score: 2 } as Answer]),
    );
    const lead: Lead = {
      name: 'Fulano de Tal', email: 'f@e.com.br', company: 'Empresa X',
      role: 'Gerente', consent: true, capturedAt: new Date().toISOString(),
    };
    const url = buildWhatsAppURL(lead, computeResult(answers));
    expect(url).toContain('https://wa.me/5511998974936?text=');
    expect(decodeURIComponent(url)).toContain('Empresa X');
  });
});
