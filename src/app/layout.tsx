import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Roboto_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700'],
  variable: '--font-grotesk',
});

const mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'IA Spend Lab — Diagnóstico de Maturidade em IA | IAgentics',
  description:
    'Descubra em 7 minutos o nível de maturidade em IA da sua empresa. Diagnóstico gratuito em 6 dimensões, com radar visual, recomendações práticas e relatório em PDF.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-brand-cream text-brand-ink antialiased">
        <noscript>
          <div style={{ padding: 20, background: '#1463ff', color: '#ffffff', textAlign: 'center' }}>
            Este aplicativo requer JavaScript ativado para funcionar.
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
