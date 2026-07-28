import type { AssessmentResult, Lead } from '@/types/assessment';
import { ASSESSMENT_DATA } from '@/data/assessment-data';

// Destinatários das notificações de lead.
// Podem ser sobrescritos por NOTIFY_EMAILS (lista separada por vírgula) —
// use quando quiser incluir mais pessoas (ex.: vinicius.ferreira@iagentics.com.br),
// o que exige o domínio verificado no Resend.
const DEFAULT_NOTIFY_EMAILS = ['rodrigo.costa@iagentics.com.br'];

export function getNotifyEmails(): string[] {
  const fromEnv = process.env.NOTIFY_EMAILS?.split(',')
    .map((e) => e.trim())
    .filter(Boolean);
  return fromEnv?.length ? fromEnv : DEFAULT_NOTIFY_EMAILS;
}

// Resultado serializado que chega do cliente (o objeto completo não é enviado pela rede)
export interface ResultSummary {
  totalScore: number;
  totalMax: number;
  totalPercentage: number;
  levelLabel: string;
  levelHeadline: string;
  pillars: { name: string; percentage: number }[];
  weakest: string[];
}

export function summarizeResult(result: AssessmentResult): ResultSummary {
  return {
    totalScore: result.totalScore,
    totalMax: result.totalMax,
    totalPercentage: result.totalPercentage,
    levelLabel: result.level.label,
    levelHeadline: result.level.headline,
    pillars: ASSESSMENT_DATA.map((p) => ({
      name: p.shortName,
      percentage: result.pillarScores[p.id].percentage,
    })),
    weakest: result.weakestPillars.map(
      (id) => ASSESSMENT_DATA.find((p) => p.id === id)?.shortName ?? id,
    ),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  } catch {
    return iso;
  }
}

export function buildSubject(lead: Lead, result?: ResultSummary | null): string {
  return result
    ? `[IA Spend Lab] Diagnóstico concluído — ${lead.company} (${result.levelLabel} · ${result.totalPercentage}%)`
    : `[IA Spend Lab] Novo cadastro — ${lead.name} (${lead.company})`;
}

export function buildHtml(lead: Lead, result?: ResultSummary | null): string {
  const rows = [
    ['Nome', lead.name],
    ['E-mail', lead.email],
    ['Empresa', lead.company],
    ['Cargo', lead.role],
    ['Consentimento LGPD', lead.consent ? 'Sim' : 'Não'],
    ['Data/hora', formatDate(lead.capturedAt)],
  ]
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;color:#6c6f93;font-size:13px;border-bottom:1px solid #e9edf5;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;color:#0e0b3d;font-size:13px;font-weight:600;border-bottom:1px solid #e9edf5;">${escapeHtml(String(value))}</td>
        </tr>`,
    )
    .join('');

  const resultBlock = result
    ? `
      <h3 style="margin:24px 0 8px;font-size:15px;color:#0e0b3d;">Resultado do diagnóstico</h3>
      <p style="margin:0 0 12px;font-size:14px;color:#0e0b3d;">
        <strong style="font-size:20px;">${result.totalScore}/${result.totalMax}</strong>
        &nbsp;·&nbsp; <strong style="color:#1463ff;">${result.totalPercentage}%</strong>
        &nbsp;·&nbsp; <span style="background:#1463ff;color:#fff;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:700;">${escapeHtml(result.levelLabel)}</span>
      </p>
      <p style="margin:0 0 16px;font-size:13px;color:#535479;">${escapeHtml(result.levelHeadline)}</p>
      <table style="border-collapse:collapse;width:100%;max-width:520px;">
        ${result.pillars
          .map(
            (p) => `
          <tr>
            <td style="padding:6px 12px;color:#535479;font-size:13px;border-bottom:1px solid #e9edf5;">${escapeHtml(p.name)}</td>
            <td style="padding:6px 12px;color:#0e0b3d;font-size:13px;font-weight:600;text-align:right;border-bottom:1px solid #e9edf5;">${p.percentage}%</td>
          </tr>`,
          )
          .join('')}
      </table>
      <p style="margin:16px 0 0;font-size:13px;color:#535479;">
        <strong style="color:#0e0b3d;">Dimensões mais frágeis:</strong> ${escapeHtml(result.weakest.join(', '))}
      </p>`
    : `<p style="margin:20px 0 0;font-size:13px;color:#6c6f93;">
         O contato ainda não concluiu o questionário — este e-mail registra o cadastro.
       </p>`;

  return `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;background:#f7f9fc;padding:24px;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;padding:28px;">
      <p style="margin:0 0 4px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6c6f93;">IA Spend Lab</p>
      <h2 style="margin:0 0 20px;font-size:20px;color:#0e0b3d;">
        ${result ? 'Diagnóstico concluído' : 'Novo cadastro no diagnóstico'}
      </h2>
      <table style="border-collapse:collapse;width:100%;max-width:520px;">${rows}</table>
      ${resultBlock}
      <p style="margin:28px 0 0;font-size:11px;color:#8b90a8;">
        Enviado automaticamente pela ferramenta de diagnóstico do IA Spend Lab.
      </p>
    </div>
  </div>`;
}

export function buildText(lead: Lead, result?: ResultSummary | null): string {
  const lines = [
    result ? 'IA Spend Lab — Diagnóstico concluído' : 'IA Spend Lab — Novo cadastro',
    '',
    `Nome: ${lead.name}`,
    `E-mail: ${lead.email}`,
    `Empresa: ${lead.company}`,
    `Cargo: ${lead.role}`,
    `Consentimento LGPD: ${lead.consent ? 'Sim' : 'Não'}`,
    `Data/hora: ${formatDate(lead.capturedAt)}`,
  ];
  if (result) {
    lines.push(
      '',
      `Pontuação: ${result.totalScore}/${result.totalMax} (${result.totalPercentage}%)`,
      `Nível: ${result.levelLabel} — ${result.levelHeadline}`,
      '',
      'Dimensões:',
      ...result.pillars.map((p) => `  - ${p.name}: ${p.percentage}%`),
      '',
      `Mais frágeis: ${result.weakest.join(', ')}`,
    );
  } else {
    lines.push('', 'O contato ainda não concluiu o questionário.');
  }
  return lines.join('\n');
}
