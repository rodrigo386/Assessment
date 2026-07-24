'use client';

import { useState } from 'react';
import type { Lead } from '@/types/assessment';

interface LeadFormProps {
  onSubmit: (lead: Lead) => void;
  submitting?: boolean;
  submitLabel?: string;
}

const inputClass =
  'w-full rounded-xl border border-brand-border-cool bg-brand-paper px-4 py-3 text-base text-brand-ink placeholder:text-brand-muted focus:border-brand-blue focus:outline-none';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function LeadForm({ onSubmit, submitting, submitLabel = 'Ver meu diagnóstico →' }: LeadFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [consent, setConsent] = useState(false);

  const isValid =
    name.trim().length >= 2 &&
    isValidEmail(email) &&
    company.trim().length >= 2 &&
    role.trim().length >= 2 &&
    consent;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid || submitting) return;
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      role: role.trim(),
      consent,
      capturedAt: new Date().toISOString(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="lead-name" className="text-sm font-medium text-brand-ink">
          Nome completo *
        </label>
        <input
          id="lead-name"
          type="text"
          required
          minLength={2}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
          placeholder="Seu nome"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="lead-email" className="text-sm font-medium text-brand-ink">
          E-mail corporativo *
        </label>
        <input
          id="lead-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          placeholder="voce@suaempresa.com.br"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="lead-company" className="text-sm font-medium text-brand-ink">
            Empresa *
          </label>
          <input
            id="lead-company"
            type="text"
            required
            minLength={2}
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
            placeholder="Nome da empresa"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="lead-role" className="text-sm font-medium text-brand-ink">
            Cargo *
          </label>
          <input
            id="lead-role"
            type="text"
            required
            minLength={2}
            autoComplete="organization-title"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={inputClass}
            placeholder="Ex: Gerente de Operações"
          />
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-border-cool bg-brand-sky/50 p-3 text-xs text-brand-text">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#1463ff]"
        />
        <span>
          Autorizo a IAgentics a entrar em contato sobre o resultado deste diagnóstico e conteúdos
          relacionados ao IA Spend Lab, conforme a LGPD. *
        </span>
      </label>

      <button
        type="submit"
        disabled={!isValid || submitting}
        className="mt-1 rounded-full bg-brand-blue px-6 py-3.5 text-base font-semibold text-white transition hover:bg-brand-blue-deep disabled:cursor-not-allowed disabled:bg-brand-border-cool disabled:text-brand-muted"
      >
        {submitting ? 'Preparando seu diagnóstico…' : submitLabel}
      </button>
    </form>
  );
}
