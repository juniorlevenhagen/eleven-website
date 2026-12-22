import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { ui } from '@/components/Layout/ui';

// Página fora do índice do Google até os cases serem publicados.
// Quando tiver projetos: remova o "robots" abaixo e adicione /portfolio de volta ao sitemap.
export const metadata: Metadata = {
  title: 'Portfólio de Projetos | Eleven — Soluções Digitais',
  description:
    'Conheça nossos projetos de sucesso em desenvolvimento web. Cases reais de sites que convertem e geram resultados.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/portfolio' },
};

export default function PortfolioPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Portfólio"
        title={
          <>
            Nossos cases estão <Accent>chegando.</Accent>
          </>
        }
        description="Estamos preparando a vitrine com os projetos que entregamos — sites, sistemas, CRMs e campanhas com resultados reais. Enquanto isso, conheça nossos serviços ou fale com a gente."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/services" className={ui.btnPrimary}>
            Ver serviços
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/contact" className={ui.btnGhost}>
            Falar com a Eleven
          </Link>
        </div>
      </PageHero>
    </PageShell>
  );
}
