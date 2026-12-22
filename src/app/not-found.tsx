import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { ui } from '@/components/Layout/ui';

export const metadata = {
  title: 'Página não encontrada | Eleven — Soluções Digitais',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageShell hideFooterCta>
      <PageHero
        eyebrow="Erro 404"
        title={
          <>
            Essa página <Accent>não existe.</Accent>
          </>
        }
        description="O link pode estar quebrado ou a página foi removida. Que tal recomeçar por aqui?"
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/" className={ui.btnPrimary}>
            Ir para a home
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/services" className={ui.btnGhost}>
            Ver serviços
          </Link>
          <Link href="/contact" className={ui.btnGhost}>
            Contato
          </Link>
        </div>
      </PageHero>
    </PageShell>
  );
}
