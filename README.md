# IA Spend Lab — Diagnóstico de Maturidade em IA

Ferramenta de diagnóstico gratuita da [IAgentics](https://www.iagentics.com.br) para captação de leads do **IA Spend Lab**.

O visitante informa seus dados de contato, responde **24 perguntas em 6 dimensões** (baseadas nos modelos de maturidade de Gartner, Microsoft, IBM, FGV e ANIA) e recebe na hora o resultado: nível de maturidade (Inicial → Emergente → Estruturado → Líder), radar visual, recomendações práticas e relatório em PDF.

## Fluxo

1. `/` — landing page com a proposta de valor do IA Spend Lab
2. `/cadastro` — captura do lead (nome, e-mail, empresa, cargo + consentimento LGPD) **antes** das perguntas, para não perder o contato em caso de abandono
3. `/diagnostico` — wizard com as 24 perguntas (escala Inexistente → Ocasional → Definido → Integrado)
4. `/resultado` — diagnóstico completo, com CTAs de WhatsApp, agendamento e PDF

## Configuração

Os contatos ficam centralizados em `src/data/site-config.ts` — **troque os placeholders** de WhatsApp (`whatsappNumber`) e agendamento (`schedulingUrl`) antes de publicar.

### Notificação por e-mail

A cada lead são enviados dois e-mails para `rodrigo.costa@iagentics.com.br`
(padrão em `src/lib/email.ts`, ajustável pela variável `NOTIFY_EMAILS`):

1. **No cadastro** — dados do contato (nome, e-mail, empresa, cargo, consentimento LGPD)
2. **Na conclusão** — os mesmos dados + nível de maturidade, % por dimensão e o **PDF do diagnóstico em anexo**

O `Reply-To` é o e-mail do lead, então basta responder para falar com ele.

Configure as variáveis de ambiente (veja `.env.example`) com **Resend** (`RESEND_API_KEY` + `EMAIL_FROM`)
ou **SMTP** (`SMTP_HOST`/`SMTP_PORT`/`SMTP_USER`/`SMTP_PASS`). Sem provedor configurado, a rota
`/api/notify` apenas registra o lead no log do servidor e o fluxo do usuário segue normalmente.

Para enviar a mais destinatários, defina `NOTIFY_EMAILS` (separados por vírgula) — no Resend isso
exige o domínio verificado em resend.com/domains, pois contas não verificadas só entregam ao dono.

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
npm run test:run   # testes (vitest)
npm run build      # build de produção
```

Estado do questionário persiste em `localStorage` (zustand/persist) — não há backend.
