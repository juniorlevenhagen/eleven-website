import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { ASSETS } from '@/constants/paths';
import { CONTACT, whatsappLink } from '@/constants/contact';

const siteMap = {
  Navegação: [
    { name: 'Home', href: '/' },
    { name: 'Serviços', href: '/services' },
    { name: 'Sobre', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contato', href: '/contact' },
  ],
  Informações: [
    { name: 'FAQ', href: '/faq' },
    { name: 'Como Trabalhamos', href: '/process' },
    { name: 'Política de Privacidade', href: '/privacy' },
    { name: 'Termos de Uso', href: '/terms' },
  ],
  Serviços: [
    { name: 'CRM & Automações', href: '/services#crm' },
    { name: 'Sites & Landing Pages', href: '/services#sites' },
    { name: 'Apps & Sistemas', href: '/services#apps' },
    { name: 'Marketing Digital', href: '/services#marketing' },
  ],
};

export const Footer = ({ hideCta = false }: { hideCta?: boolean }) => {
  return (
    <footer
      className={`bg-noise relative overflow-hidden bg-[#08080a] px-5 text-white sm:px-8 ${
        hideCta ? 'border-t border-white/10 pt-16' : 'pt-28 sm:pt-36'
      }`}
      role="contentinfo"
    >
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-[#c6ff3d]/[0.08] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* CTA */}
        {!hideCta && (
        <div className="reveal mb-28 text-center sm:mb-36">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-white/40">
            Próximo passo
          </p>
          <h2 className="mx-auto max-w-4xl text-[clamp(2.75rem,7.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            Vamos construir o seu{' '}
            <span className="font-display text-shimmer italic">2027?</span>
          </h2>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link
              href="/start"
              className="group inline-flex items-center gap-2 rounded-full bg-[#c6ff3d] px-8 py-4 text-lg font-semibold text-black transition-all duration-300 hover:shadow-[0_0_50px_6px_rgba(198,255,61,0.35)]"
            >
              Começar projeto
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-4 text-lg font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              Falar no WhatsApp
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </div>
        )}

        {/* links */}
        <div className="grid grid-cols-2 gap-10 border-t border-white/10 py-14 md:grid-cols-5">
          <div className="col-span-2">
            <Link
              href="/"
              className="mb-5 inline-block rounded-md"
              aria-label="Eleven — Soluções Digitais - Página inicial"
            >
              <Image
                src={ASSETS.LOGOS.LIGHT}
                alt="Eleven — Soluções Digitais"
                width={420}
                height={96}
                className="h-10 w-auto"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/45">
              Desenvolvimento web profissional com foco em resultados.{' '}
              {CONTACT.CITY} — atendendo todo o Brasil.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${CONTACT.EMAIL}`}
                className="text-white/65 transition-colors hover:text-[#c6ff3d]"
              >
                {CONTACT.EMAIL}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/65 transition-colors hover:text-[#c6ff3d]"
              >
                WhatsApp {CONTACT.PHONE_DISPLAY}
              </a>
              <a
                href={CONTACT.INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/65 transition-colors hover:text-[#c6ff3d]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Instagram {CONTACT.INSTAGRAM_HANDLE}
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </div>
          </div>

          {Object.entries(siteMap).map(([category, links]) => {
            const id = `footer-${category.toLowerCase().replace(/\s+/g, '-')}`;
            return (
              <nav key={category} aria-labelledby={id}>
                <h3
                  id={id}
                  className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-white/35"
                >
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/65 transition-colors hover:text-[#c6ff3d]"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 py-8 text-xs text-white/35 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Eleven — Soluções Digitais. Todos os direitos
            reservados.
          </p>
          <p>Feito com Next.js, café e obsessão por detalhes.</p>
        </div>
      </div>

      {/* wordmark gigante */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-[0.22em] select-none text-center text-[clamp(6rem,26vw,22rem)] font-semibold leading-none tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.16)]"
      >
        eleven
      </div>
    </footer>
  );
};
