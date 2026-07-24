interface WizardNavProps {
  canGoBack: boolean;
  canGoForward: boolean;
  isLastQuestion: boolean;
  onBack: () => void;
  onNext: () => void;
}

export function WizardNav({ canGoBack, canGoForward, isLastQuestion, onBack, onNext }: WizardNavProps) {
  return (
    <div className="mt-2 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        disabled={!canGoBack}
        className="rounded-full border border-brand-border-cool px-5 py-3 text-sm font-medium text-brand-text hover:bg-brand-sky disabled:cursor-not-allowed disabled:opacity-40"
      >
        ← Voltar
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canGoForward}
        className="rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue-deep disabled:cursor-not-allowed disabled:bg-brand-border-cool disabled:text-brand-muted"
      >
        {isLastQuestion ? 'Ver meu resultado →' : 'Próxima →'}
      </button>
    </div>
  );
}
