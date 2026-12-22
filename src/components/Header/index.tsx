'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS } from '@/constants/paths';

const NAV = [
  { name: 'Home', href: '/' },
  { name: 'Serviços', href: '/services' },
  { name: 'Sobre', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contato', href: '/contact' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pl-5 pr-2 transition-all duration-500 ${
          scrolled || isMenuOpen
            ? 'border-white/10 bg-[#0c0c0f]/85 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-white/[0.07] bg-[#0c0c0f]/90 backdrop-blur-md'
        }`}
      >
        <Link href="/" className="flex items-center" aria-label="Eleven — página inicial">
          <Image
            src={ASSETS.LOGOS.LIGHT}
            alt="Eleven — Soluções Digitais"
            width={420}
            height={96}
            priority
            className="h-7 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? 'bg-white/10 text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/start"
            className="group hidden items-center gap-1.5 rounded-full bg-[#c6ff3d] px-4 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            Começar projeto
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white md:hidden"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-all duration-300 ${
                  isMenuOpen ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-all duration-300 ${
                  isMenuOpen ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="animate-rise mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0f]/95 p-3 backdrop-blur-xl md:hidden"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium text-white/80 hover:bg-white/5 hover:text-white"
            >
              {item.name}
              <ArrowUpRight className="h-4 w-4 text-white/30" />
            </Link>
          ))}
          <Link
            href="/start"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-[#c6ff3d] px-4 py-3.5 font-semibold text-black"
          >
            Começar projeto
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
};
