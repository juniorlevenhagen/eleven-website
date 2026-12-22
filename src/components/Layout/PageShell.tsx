import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { ScrollProgress } from '@/components/Effects/ScrollProgress';

type Props = {
  children: ReactNode;
  /** esconde a chamada "Vamos construir o seu 2027?" do rodapé (ex.: páginas de formulário) */
  hideFooterCta?: boolean;
};

/** Estrutura padrão de todas as páginas públicas. */
export function PageShell({ children, hideFooterCta = false }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-white">
      <ScrollProgress />
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer hideCta={hideFooterCta} />
      <WhatsAppButton />
    </div>
  );
}
