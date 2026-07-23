# IA Spend Lab — Diagnóstico de Maturidade em IA

Ferramenta de diagnóstico gratuita da [IAgentics](https://www.iagentics.com.br) para captação de leads do **IA Spend Lab**.

O visitante responde **24 perguntas em 6 dimensões** (baseadas nos modelos de maturidade de Gartner, Microsoft, IBM, FGV e ANIA), informa seus dados de contato e desbloqueia o resultado: nível de maturidade (Inicial → Emergente → Estruturado → Líder), radar visual, recomendações práticas e relatório em PDF.

## Fluxo

1. `/` — landing page com a proposta de valor do IA Spend Lab
2. `/diagnostico` — wizard com as 24 perguntas (escala Inexistente → Ocasional → Definido → Integrado)
3. `/resultado` — gate de captura de lead (nome, e-mail, empresa, cargo + consentimento LGPD) e, após o envio, o diagnóstico completo com CTAs de WhatsApp, agendamento e PDF

## Configuração

Os contatos ficam centralizados em `src/data/site-config.ts` — **troque os placeholders** de WhatsApp (`whatsappNumber`) e agendamento (`schedulingUrl`) antes de publicar.

A captura de lead é **mockada** em `src/lib/leads.ts` (registra no console). Para plugar um backend (Supabase, webhook, CRM), basta trocar o corpo de `saveLead` mantendo a assinatura.

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
npm run test:run   # testes (vitest)
npm run build      # build de produção
```

Estado do questionário persiste em `localStorage` (zustand/persist) — não há backend.
