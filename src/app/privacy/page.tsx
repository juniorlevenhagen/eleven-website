import { Metadata } from 'next';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { CONTACT } from '@/constants/contact';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Eleven — Soluções Digitais',
  description:
    'Política de privacidade e proteção de dados da Eleven — Soluções Digitais. Saiba como protegemos suas informações.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Política de <Accent>privacidade.</Accent>
          </>
        }
        description={`Última atualização: ${new Date().toLocaleDateString('pt-BR')}`}
      />
      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="legal-prose mx-auto max-w-3xl">
            <section>
              <h2>
                1. Introdução
              </h2>
              <p>
                A Eleven — Soluções Digitais (&ldquo;nós&rdquo;,
                &ldquo;nosso&rdquo; ou &ldquo;nossa&rdquo;) está comprometida em
                proteger sua privacidade. Esta Política de Privacidade explica
                como coletamos, usamos, divulgamos e protegemos suas informações
                quando você utiliza nossos serviços.
              </p>
            </section>

            <section>
              <h2>
                2. Informações que Coletamos
              </h2>
              <p>
                Podemos coletar os seguintes tipos de informações:
              </p>
              <ul>
                <li>Informações de contato (nome, email, telefone)</li>
                <li>Informações do projeto</li>
                <li>Dados de uso do site</li>
                <li>Informações técnicas do dispositivo</li>
              </ul>
            </section>

            <section>
              <h2>
                3. Como Usamos suas Informações
              </h2>
              <p>
                Utilizamos suas informações para:
              </p>
              <ul>
                <li>Fornecer e manter nossos serviços</li>
                <li>Comunicar-se sobre seu projeto</li>
                <li>Melhorar nossos serviços</li>
                <li>Cumprir obrigações legais</li>
              </ul>
            </section>

            <section>
              <h2>
                4. Proteção de Dados
              </h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais
                para proteger suas informações, incluindo:
              </p>
              <ul>
                <li>Criptografia de dados</li>
                <li>Controles de acesso</li>
                <li>Monitoramento de segurança</li>
                <li>Treinamento de equipe</li>
              </ul>
            </section>

            <section>
              <h2>
                5. Seus Direitos
              </h2>
              <p>Você tem o direito de:</p>
              <ul>
                <li>Acessar suas informações pessoais</li>
                <li>Corrigir dados imprecisos</li>
                <li>Solicitar a exclusão de dados</li>
                <li>Retirar seu consentimento</li>
              </ul>
            </section>

            <section>
              <h2>
                6. Contato
              </h2>
              <p>
                Para questões sobre esta Política de Privacidade, entre em
                contato conosco através de:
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
