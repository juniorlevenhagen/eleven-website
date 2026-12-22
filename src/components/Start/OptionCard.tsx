import React from 'react';
import { Check } from 'lucide-react';

interface OptionCardProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  /** 'radio' para escolha única, 'checkbox' para múltipla */
  mode?: 'radio' | 'checkbox';
}

export const OptionCard = ({ label, isSelected, onClick, mode = 'checkbox' }: OptionCardProps) => (
  <button
    type="button"
    role={mode}
    aria-checked={isSelected}
    onClick={onClick}
    className={`group flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6 ${
      isSelected
        ? 'border-[#c6ff3d]/70 bg-[#c6ff3d]/[0.08]'
        : 'border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
    }`}
  >
    <span className="text-base font-medium sm:text-lg">{label}</span>
    <span
      aria-hidden="true"
      className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border transition-all ${
        isSelected ? 'border-[#c6ff3d] bg-[#c6ff3d] text-black' : 'border-white/20'
      }`}
    >
      {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
    </span>
  </button>
);
