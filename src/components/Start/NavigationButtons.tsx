import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ui } from '@/components/Layout/ui';

interface NavigationButtonsProps {
  currentStep: number;
  onPrevious: () => void;
  onNext: () => void;
}

export const NavigationButtons = ({ currentStep, onPrevious, onNext }: NavigationButtonsProps) => (
  <div className="mt-8 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
    {currentStep > 1 ? (
      <button type="button" onClick={onPrevious} className={ui.btnGhost}>
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </button>
    ) : (
      <span />
    )}
    <button type="button" onClick={onNext} className={ui.btnPrimary}>
      {currentStep === 3 ? 'Solicitar orçamento' : 'Próximo'}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  </div>
);
