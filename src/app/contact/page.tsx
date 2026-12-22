'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Instagram, Mail, MapPin, MessageCircle, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { SpotlightCard } from '@/components/Effects/SpotlightCard';
import { ui } from '@/components/Layout/ui';
import { CONTACT, whatsappLink } from '@/constants/contact';

const CHANNELS = [
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: CONTACT.PHONE_DISPLAY,
    href: whatsappLink(),
    external: true,
    accent: '#25d366',
  },
  {
    icon: Mail,
    title: 'E-mail',
    value: CONTACT.EMAIL,
    href: `mailto:${CONTACT.EMAIL}`,
    external: false,
    accent: '#c6ff3d',
  },
  {
    icon: Instagram,
    title: 'Instagram',
    value: CONTACT.INSTAGRAM_HANDLE,
    href: CONTACT.INSTAGRAM_URL,
    external: true,
    accent: '#ff7a9c',
  },
  {
    icon: MapPin,
    title: 'Endereço',
    value: `${CONTACT.CITY} — atendemos todo o Brasil`,
    href: null,
    external: false,
    accent: '#7cf5ff',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Erro ao enviar mensagem');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Erro:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell hideFooterCta>
      <PageHero
        eyebrow="Contato"
        title={
          <>
            Vamos <Accent>conversar?</Accent>
          </>
        }
        description="Estamos prontos para ajudar você a transformar sua presença digital. Respondemos rápido."
      />

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[1.4fr_1fr]">
          <section
            className={`${ui.card} reveal p-7 sm:p-10`}
            aria-labelledby="contact-form-heading"
          >
            <h2
              id="contact-form-heading"
              className="mb-8 text-2xl font-semibold tracking-[-0.03em]"
            >
              Fale conosco
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={ui.label}>
                    Nome <span className="text-[#c6ff3d]" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className={ui.input}
                    placeholder="Seu nome completo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={ui.label}>
                    E-mail <span className="text-[#c6ff3d]" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    className={ui.input}
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className={ui.label}>
                  Mensagem <span className="text-[#c6ff3d]" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className={`${ui.input} resize-none`}
                  placeholder="Conte um pouco sobre o seu projeto"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div aria-live="polite">
                {submitStatus === 'success' && (
                  <p className="flex items-center gap-3 rounded-2xl border border-[#c6ff3d]/30 bg-[#c6ff3d]/10 p-4 text-[#c6ff3d]">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                    Obrigado! Sua mensagem foi enviada com sucesso.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-red-300">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    Ops! Algo deu errado. Por favor, tente novamente.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className={`${ui.btnPrimary} w-full sm:w-auto`}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
                {!isSubmitting && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </form>
          </section>

          <aside className="flex flex-col gap-4" aria-label="Informações de contato">
            {CHANNELS.map((c) => {
              const inner = (
                <div className="flex items-center gap-5 p-6">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl transition-transform duration-500 group-hover/spot:rotate-[-8deg]"
                    style={{ background: `${c.accent}1a`, color: c.accent }}
                  >
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                      {c.title}
                    </h3>
                    <p className="mt-1 break-words text-white/85">{c.value}</p>
                  </div>
                </div>
              );
              return (
                <div key={c.title} className="reveal">
                  <SpotlightCard glow={`${c.accent}22`}>
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="block"
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </SpotlightCard>
                </div>
              );
            })}
            <div className="reveal mt-auto rounded-3xl bg-[#c6ff3d] p-7 text-black">
              <h3 className="mb-2 text-xl font-semibold tracking-[-0.02em]">
                Já sabe o que precisa?
              </h3>
              <p className="mb-6 text-black/70">
                Monte seu projeto em 3 passos e receba um orçamento personalizado.
              </p>
              <Link href="/start" className={ui.btnDark}>
                Configurar projeto
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
