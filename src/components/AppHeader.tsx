import Image from 'next/image';
import Link from 'next/link';

interface AppHeaderProps {
  right?: React.ReactNode;
}

export function AppHeader({ right }: AppHeaderProps) {
  return (
    <header className="w-full border-b border-brand-border bg-brand-cream/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 focus-visible:outline-none">
          <Image
            src="/logo.webp"
            alt="IAgentics"
            width={148}
            height={37}
            priority
            className="h-8 w-auto object-contain"
          />
          <span className="hidden border-l border-brand-border pl-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-blue-deep sm:inline">
            IA Spend Lab
          </span>
        </Link>
        {right && <div className="flex items-center gap-2">{right}</div>}
      </div>
    </header>
  );
}
