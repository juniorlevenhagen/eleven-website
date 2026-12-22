"use client";

import { useState } from "react";
import { Target, Settings, Rocket } from "lucide-react";
import { PageShell } from "@/components/Layout/PageShell";
import { Accent } from "@/components/Layout/PageHero";
import {
  StepIndicator,
  OptionCard,
  SummaryBox,
  NavigationButtons,
  ContactForm,
} from "@/components/Start";

interface SelectedOptions {
  siteType: string | null;
  features: string[];
  extras: string[];
}

export default function StartPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<SelectedOptions>({
    siteType: null,
    features: [],
    extras: [],
  });
  const [showContactForm, setShowContactForm] = useState(false);
  const [stepError, setStepError] = useState("");

  const siteTypes = {
    institucional: "Site Institucional",
    ecommerce: "Loja Virtual",
    landing: "Landing Page",
    portal: "Portal/Sistema Web",
    blog: "Blog/Site de Conteúdo",
    outros: "Projeto Personalizado",
  };

  const features = {
    design_responsivo: "Design Responsivo",
    cms: "Sistema de Gerenciamento",
    seo: "Otimização SEO",
    formularios: "Formulários de Contato",
    galeria: "Galeria de Fotos",
    blog_funcional: "Sistema de Blog",
    multiidioma: "Multi-idiomas",
    area_restrita: "Área Restrita",
  };

  const extras = {
    chatbot: "Chatbot Inteligente",
    analytics: "Google Analytics",
    whatsapp: "Integração WhatsApp",
    "redes-sociais": "Redes Sociais",
    newsletter: "Newsletter",
    mapas: "Mapa Interativo",
    agenda: "Sistema de Agendamento",
    "api-externa": "Integrações Especiais",
  };

  const steps = [
    { number: 1, label: "Tipo de Site" },
    { number: 2, label: "Funcionalidades" },
    { number: 3, label: "Recursos Extras" },
  ];

  const selectSiteType = (type: string) => {
    setStepError("");
    setSelectedOptions((prev) => ({ ...prev, siteType: type }));
  };

  const toggleOption = (option: string, category: "features" | "extras") => {
    setSelectedOptions((prev) => {
      const currentOptions = prev[category];
      const newOptions = currentOptions.includes(option)
        ? currentOptions.filter((item) => item !== option)
        : [...currentOptions, option];

      return { ...prev, [category]: newOptions };
    });
  };

  const nextStep = () => {
    if (currentStep === 1 && !selectedOptions.siteType) {
      setStepError("Selecione o tipo de projeto para continuar.");
      return;
    }
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    } else {
      finishConfiguration();
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const finishConfiguration = () => {
    setShowContactForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const STEP_CONTENT = {
    1: {
      icon: Target,
      title: "Que tipo de projeto você precisa?",
      subtitle: "Escolha a opção que melhor descreve seu projeto principal",
    },
    2: {
      icon: Settings,
      title: "Quais funcionalidades você precisa?",
      subtitle: "Marque todas as opções que se aplicam ao seu projeto",
    },
    3: {
      icon: Rocket,
      title: "Recursos extras e integrações",
      subtitle: "Funcionalidades avançadas para potencializar seu projeto",
    },
  } as const;
  const step = STEP_CONTENT[currentStep as 1 | 2 | 3];

  return (
    <PageShell hideFooterCta>
      <section className="bg-noise relative overflow-hidden px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_20%,transparent_75%)]" />
          <div className="animate-orb absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[#c6ff3d]/[0.08] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-5xl">
          {!showContactForm ? (
            <>
              <header className="mb-14">
                <p className="animate-rise mb-6 text-sm font-medium uppercase tracking-[0.2em] text-[#c6ff3d]">
                  Orçamento em 3 passos
                </p>
                <h1
                  className="animate-rise max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
                  style={{ animationDelay: "80ms" }}
                >
                  Configure seu projeto <Accent>ideal.</Accent>
                </h1>
                <p
                  className="animate-rise mt-6 max-w-xl text-lg text-white/55"
                  style={{ animationDelay: "160ms" }}
                >
                  Selecione as funcionalidades que você precisa e vamos criar um
                  orçamento personalizado para você.
                </p>
              </header>

              <StepIndicator currentStep={currentStep} steps={steps} />

              <div
                key={currentStep}
                className="animate-rise rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-10"
              >
                <div className="mb-8 flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#c6ff3d]/10 text-[#c6ff3d]"
                  >
                    <step.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                      {step.title}
                    </h2>
                    <p className="mt-1 text-white/50">{step.subtitle}</p>
                  </div>
                </div>

                {currentStep === 1 && (
                  <div
                    role="radiogroup"
                    aria-label="Tipo de projeto"
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {Object.entries(siteTypes).map(([key, label]) => (
                      <OptionCard
                        key={key}
                        mode="radio"
                        label={label}
                        isSelected={selectedOptions.siteType === key}
                        onClick={() => selectSiteType(key)}
                      />
                    ))}
                  </div>
                )}

                {currentStep === 2 && (
                  <div
                    role="group"
                    aria-label="Funcionalidades"
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {Object.entries(features).map(([key, label]) => (
                      <OptionCard
                        key={key}
                        label={label}
                        isSelected={selectedOptions.features.includes(key)}
                        onClick={() => toggleOption(key, "features")}
                      />
                    ))}
                  </div>
                )}

                {currentStep === 3 && (
                  <>
                    <div
                      role="group"
                      aria-label="Recursos extras"
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {Object.entries(extras).map(([key, label]) => (
                        <OptionCard
                          key={key}
                          label={label}
                          isSelected={selectedOptions.extras.includes(key)}
                          onClick={() => toggleOption(key, "extras")}
                        />
                      ))}
                    </div>
                    <div className="mt-8">
                      <SummaryBox
                        selectedOptions={selectedOptions}
                        siteTypes={siteTypes}
                        features={features}
                        extras={extras}
                      />
                    </div>
                  </>
                )}

                {stepError && (
                  <p role="alert" className="mt-6 text-sm text-red-300">
                    {stepError}
                  </p>
                )}
              </div>

              <NavigationButtons
                currentStep={currentStep}
                onPrevious={previousStep}
                onNext={nextStep}
              />
            </>
          ) : (
            <>
              <header className="mb-12">
                <p className="animate-rise mb-6 text-sm font-medium uppercase tracking-[0.2em] text-[#c6ff3d]">
                  Último passo
                </p>
                <h1 className="animate-rise max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                  Quase <Accent>lá.</Accent>
                </h1>
              </header>
              <ContactForm
                selectedOptions={selectedOptions}
                siteTypes={siteTypes}
                features={features}
                extras={extras}
              />
              <button
                type="button"
                onClick={() => setShowContactForm(false)}
                className="mt-6 text-sm text-white/50 underline-offset-4 hover:text-white hover:underline"
              >
                ← Editar escolhas
              </button>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}
