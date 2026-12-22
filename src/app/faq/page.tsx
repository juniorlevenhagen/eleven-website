import { Metadata } from 'next';
import Link from 'next/link';
import { Plus, ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { ui } from '@/components/Layout/ui';
import { whatsappLink } from '@/constants/contact';

export const metadata: Metadata = {
  title: 'Perguntas Frequentes | Eleven — Soluções Digitais',
  description:
    'Tire suas dúvidas sobre nossos serviços de desenvolvimento web, prazos, preços, suporte e muito mais.',
  alternates: { canonical: '/faq' },
};

const faqs = [
  {
    question: 'Como funciona o processo de desenvolvimento?',
    answer:
      "Nosso processo é dividido em 6 etapas principais: Planejamento, Design, Desenvolvimento, Testes, Lançamento e Suporte. Em cada etapa, mantemos você informado e envolvido, garantindo que o resultado final atenda exatamente às suas expectativas. Você pode conhecer mais detalhes do nosso processo na página Como Trabalhamos.",
  },
  {
    question: 'Quanto tempo leva para desenvolver um projeto?',
    answer:
      'O tempo de desenvolvimento varia de acordo com o escopo da solução. Landing Pages e sites corporativos costumam levar de 10 a 20 dias. Configurações de CRM e automações levam de 15 a 30 dias. Já sistemas Web/SaaS e aplicativos sob medida levam a partir de 45 dias. Estruturamos todo o cronograma em entregas planejadas.',
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer:
      'Aceitamos diversas formas de pagamento: transferência bancária, PIX, cartão de crédito (parcelado em até 12x) e boleto bancário. Para projetos maiores, oferecemos a opção de pagamento em etapas, alinhadas com as fases do desenvolvimento.',
  },
  {
    question: 'Vocês oferecem suporte após o lançamento?',
    answer:
      'Sim! Todos os nossos projetos sob demanda incluem um período de garantia e suporte gratuito após o lançamento. Além disso, oferecemos planos de evolução e manutenção contínua, ideais para manter softwares, CRMs e campanhas sempre atualizados.',
  },
  {
    question: 'Como é feita a atualização do conteúdo?',
    answer:
      'Oferecemos duas opções: 1) Integração com sistemas de gerenciamento de conteúdo (CMS) amigáveis, onde você mesmo faz as atualizações de forma simples; 2) Suporte contínuo através de nossos planos de manutenção mensal.',
  },
  {
    question: 'Vocês fazem a hospedagem do site?',
    answer:
      'Sim! Auxiliamos na escolha e configuração da melhor infraestrutura cloud (como AWS, Vercel, Supabase ou Hostinger) para hospedar seu site ou aplicativo com segurança, velocidade e alta disponibilidade.',
  },
  {
    question: 'O site será responsivo (mobile)?',
    answer:
      'Sim! Todos os nossos projetos de sites e sistemas web são desenvolvidos com design responsivo, garantindo uma experiência impecável em computadores, tablets e celulares.',
  },
  {
    question: 'Vocês fazem SEO e Tráfego Pago?',
    answer:
      'Sim! Nossos sites e landing pages são desenvolvidos com as melhores práticas de SEO técnico. Além disso, temos uma frente dedicada de Marketing Digital & Growth, focada em gestão de campanhas de tráfego pago (Google Ads, Meta Ads) e SEO estratégico mensal para atração de leads.',
  },
];

export default function FAQPage() {
  // Dados estruturados: permite que as perguntas apareçam direto no Google
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Perguntas frequentes"
        title={
          <>
            Tire suas <Accent>dúvidas.</Accent>
          </>
        }
        description="Prazos, pagamentos, suporte e tudo o que você precisa saber antes de começar."
      />

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_2fr]">
          <aside className="reveal lg:sticky lg:top-28 lg:self-start">
            <div className={`${ui.card} p-8`}>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.03em]">Ainda tem dúvidas?</h2>
              <p className="mb-8 text-white/55">
                Entre em contato conosco para tirar todas as suas dúvidas.
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/contact" className={ui.btnPrimary}>
                  Fale conosco
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={whatsappLink('Olá! Tenho uma dúvida sobre os serviços da Eleven.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ui.btnGhost}
                >
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </aside>

          <div className="border-t border-white/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="reveal group border-b border-white/10">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-7 text-left">
                  <h3 className="text-lg font-medium tracking-[-0.01em] transition-colors group-hover:text-[#c6ff3d] sm:text-xl">
                    {faq.question}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-open:rotate-45 group-open:border-[#c6ff3d] group-open:bg-[#c6ff3d] group-open:text-black"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-8 leading-relaxed text-white/55">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
