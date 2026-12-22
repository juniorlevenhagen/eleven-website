import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { ui } from "@/components/Layout/ui";
import { SummaryBox } from "./SummaryBox";

interface ContactFormProps {
  selectedOptions: {
    siteType: string | null;
    features: string[];
    extras: string[];
  };
  siteTypes: Record<string, string>;
  features: Record<string, string>;
  extras: Record<string, string>;
}

export const ContactForm = ({
  selectedOptions,
  siteTypes,
  features,
  extras,
}: ContactFormProps) => {
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/airtable", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...contactData,
          selectedOptions,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao enviar formulário");
      }

      setSubmitStatus("success");
      setContactData({ name: "", email: "", phone: "" });
    } catch (error) {
      console.error("Erro:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
      <SummaryBox
        selectedOptions={selectedOptions}
        siteTypes={siteTypes}
        features={features}
        extras={extras}
        title="Resumo do seu projeto"
      />

      <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10">
        {submitStatus === "success" ? (
          <div className="flex h-full flex-col items-start justify-center gap-4" aria-live="polite">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c6ff3d] text-black">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">Recebemos seu projeto!</h2>
            <p className="text-white/60">
              Obrigado! Em breve entraremos em contato para discutir seu projeto.
            </p>
            <Link href="/" className={ui.btnGhost}>
              Voltar para a home
            </Link>
          </div>
        ) : (
          <>
            <h2 className="mb-2 text-2xl font-semibold tracking-[-0.03em]">
              Vamos conversar sobre seu projeto
            </h2>
            <p className="mb-8 text-white/50">
              Deixe seus dados e retornamos com um orçamento personalizado.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="start-name" className={ui.label}>Nome</label>
                <input
                  type="text"
                  id="start-name"
                  required
                  autoComplete="name"
                  className={ui.input}
                  placeholder="Seu nome completo"
                  value={contactData.name}
                  onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="start-email" className={ui.label}>E-mail</label>
                  <input
                    type="email"
                    id="start-email"
                    required
                    autoComplete="email"
                    className={ui.input}
                    placeholder="seu@email.com"
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="start-phone" className={ui.label}>WhatsApp</label>
                  <input
                    type="tel"
                    id="start-phone"
                    required
                    autoComplete="tel"
                    className={ui.input}
                    placeholder="(00) 00000-0000"
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                  />
                </div>
              </div>

              {submitStatus === "error" && (
                <p
                  className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-red-300"
                  role="alert"
                >
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  Ops! Algo deu errado. Por favor, tente novamente.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className={`${ui.btnPrimary} w-full`}
              >
                {isSubmitting ? "Enviando..." : "Enviar solicitação"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
