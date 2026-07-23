import type { Metadata } from 'next';
import { Inter, Roboto_Condensed } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const condensed = Roboto_Condensed({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
  variable: '--font-condensed',
});

export const metadata: Metadata = {
  title: 'IA Spend Lab — Diagnóstico de Maturidade em IA | IAgentics',
  description:
    'Descubra em 7 minutos o nível de maturidade em IA da sua empresa. Diagnóstico gratuito em 6 dimensões, com radar visual, recomendações práticas e relatório em PDF.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${condensed.variable}`}>
      <body className="min-h-screen bg-brand-dark text-brand-text antialiased">
        <noscript>
          <div style={{ padding: 20, background: '#00aeef', color: '#050b1e', textAlign: 'center' }}>
            Este aplicativo requer JavaScript ativado para funcionar.
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
