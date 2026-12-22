import type { Metadata } from 'next';
import { Geist, Instrument_Serif } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL } from '@/constants/site';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

const serif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  // 1. Resolve o aviso do Next.js Build definitivamente
  metadataBase: new URL(SITE_URL),

  title: 'Eleven - Soluções Digitais',
  description:
    'Criação de sites de alta performance, aplicativos web/mobile (SaaS), automação de CRM e estratégias de Marketing Digital para impulsionar suas vendas.',
  keywords: [
    'agência digital',
    'criação de sites profissionais',
    'desenvolvimento de aplicativos',
    'CRM sob medida',
    'automação de marketing',
    'gestão de tráfego pago',
    'marketing digital',
    'landing page',
    'SEO técnico',
    'sistemas SaaS',
  ],
  authors: [{ name: 'Eleven — Soluções Digitais' }],
  creator: 'Eleven — Soluções Digitais',
  publisher: 'Eleven — Soluções Digitais',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Eleven - Soluções Digitais',
    title: 'Eleven — Soluções Digitais',
    description:
      'Sites, gestão de mídia paga, redes sociais e implementação de software para empresas que querem crescer no digital.',
    images: [
      {
        // 2. Ajustado para usar a og-image.png que você salvou na public
        url: '/images/logos/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Eleven — Soluções Digitais',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eleven — Soluções Digitais',
    description:
      'Sites, gestão de mídia paga, redes sociais e implementação de software para empresas que querem crescer no digital.',
    // 3. Ajustado aqui também para a og-image.png
    images: ['/images/logos/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${geist.variable} ${serif.variable} font-sans antialiased`}>
        {/* Skip to main content link for screen readers */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white text-black px-4 py-2 rounded-full z-[60] focus:outline-none focus:ring-2 focus:ring-[#c6ff3d]"
        >
          Pular para o conteúdo principal
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
