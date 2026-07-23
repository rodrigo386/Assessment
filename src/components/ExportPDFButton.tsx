'use client';

import { useState } from 'react';
import type { Lead } from '@/types/assessment';

interface ExportPDFButtonProps {
  lead: Lead;
}

export function ExportPDFButton({ lead }: ExportPDFButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleExport() {
    setIsExporting(true);
    setError(null);
    try {
      const { exportResultsPDF } = await import('@/lib/pdf');
      await exportResultsPDF(lead);
    } catch (err) {
      console.error('PDF export failed:', err);
      setError('Não foi possível gerar o PDF. Tente novamente.');
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleExport}
        disabled={isExporting}
        className="inline-flex items-center gap-2 rounded-lg border border-brand-cyan px-5 py-3 text-sm font-semibold text-brand-cyan shadow-lg hover:bg-brand-cyan/10 disabled:cursor-wait disabled:opacity-60"
      >
        <span>📄</span>
        {isExporting ? 'Gerando PDF…' : 'Baixar relatório PDF'}
      </button>
      {error && <p className="text-xs text-brand-danger">{error}</p>}
    </div>
  );
}
