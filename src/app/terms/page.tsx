import { Metadata } from 'next';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { CONTACT } from '@/constants/contact';

export const metadata: Metadata = {
  title: 'Termos de Uso | Eleven — Soluções Digitais',
  description:
    'Termos e condições de uso dos serviços da Eleven — Soluções Digitais. Conheça nossos compromissos e responsabilidades.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Termos de <Accent>uso.</Accent>
          </>
        }
        description={`Última atualização: ${new Date().toLocaleDateString('pt-BR')}`}
      />
      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="legal-prose mx-auto max-w-3xl">
            <section>
              <h2>
                1. Aceitação dos Termos
              </h2>
              <p>
                Ao utilizar nossos serviços, você concorda com estes Termos de
                Uso. Se você não concordar com qualquer parte destes termos, não
                deverá utilizar nossos serviços.
              </p>
            </section>

            <section>
              <h2>
                2. Serviços
              </h2>
              <p>
                A Eleven — Soluções Digitais oferece os seguintes serviços:
              </p>
              <ul>
                <li>Desenvolvimento de websites</li>
                <li>Desenvolvimento de e-commerce</li>
                <li>Manutenção de sites</li>
                <li>Consultoria em desenvolvimento web</li>
              </ul>
            </section>

            <section>
              <h2>
                3. Responsabilidades
              </h2>
              <p>
                <strong>Nossas responsabilidades:</strong>
              </p>
              <ul>
                <li>Fornecer serviços de qualidade</li>
                <li>Manter a confidencialidade das informações</li>
                <li>Cumprir prazos estabelecidos</li>
                <li>Fornecer suporte técnico adequado</li>
              </ul>
              <p>
                <strong>Suas responsabilidades:</strong>
              </p>
              <ul>
                <li>Fornecer informações precisas</li>
                <li>Respeitar prazos de feedback</li>
                <li>Manter a confidencialidade de senhas</li>
                <li>Utilizar os serviços de acordo com a lei</li>
              </ul>
            </section>

            <section>
              <h2>
                4. Pagamentos
              </h2>
              <p>
                <strong>Termos de pagamento:</strong>
              </p>
              <ul>
                <li>Pagamentos são feitos conforme acordado no contrato</li>
                <li>Aceitamos diversas formas de pagamento</li>
                <li>Preços podem ser ajustados com aviso prévio</li>
                <li>Reembolsos são avaliados caso a caso</li>
              </ul>
            </section>

            <section>
              <h2>
                5. Propriedade Intelectual
              </h2>
              <p>
                <strong>Direitos autorais:</strong>
              </p>
              <ul>
                <li>O cliente mantém os direitos sobre seu conteúdo</li>
                <li>A Eleven mantém direitos sobre códigos e designs</li>
                <li>Licenças de uso são transferidas após pagamento</li>
                <li>Respeitamos direitos de terceiros</li>
              </ul>
            </section>

            <section>
              <h2>
                6. Limitação de Responsabilidade
              </h2>
              <p>
                Nossa responsabilidade é limitada ao valor pago pelos serviços.
                Não nos responsabilizamos por:
              </p>
              <ul>
                <li>Danos indiretos</li>
                <li>Perda de dados</li>
                <li>Interrupções de serviço</li>
                <li>Problemas de terceiros</li>
              </ul>
            </section>

            <section>
              <h2>
                7. Alterações nos Termos
              </h2>
              <p>
                Reservamos o direito de modificar estes termos a qualquer
                momento. Alterações significativas serão comunicadas com
                antecedência.
              </p>
            </section>

            <section>
              <h2>
                8. Contato
              </h2>
              <p>
                Para questões sobre estes Termos de Uso, entre em contato
                conosco através de:
              </p>
              <ul>
                <li>Email:{' '}
                  <a href={`mailto:${CONTACT.EMAIL}`}>{CONTACT.EMAIL}</a></li>
              </ul>
            </section>
        </div>
      </section>
    </PageShell>
  );
}
