'use client';

import { memo } from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
}

export const SectionLabel = memo(function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className="text-[11px] uppercase tracking-[0.18em] text-white/35 font-medium mb-3 px-1">
      {children}
    </div>
  );
});
