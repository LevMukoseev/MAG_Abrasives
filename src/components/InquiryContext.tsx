'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

interface InquirySelection {
  category: string;
  product: string;
  source: '' | 'catalog';
}

const InquiryContext = createContext<{
  selection: InquirySelection;
  select: (selection: InquirySelection) => void;
  reset: () => void;
} | null>(null);

export function InquiryProvider({ children, initialCategory = '' }: { children: ReactNode; initialCategory?: string }) {
  const initialSelection: InquirySelection = { category: initialCategory, product: '', source: '' };
  const [selection, select] = useState(initialSelection);
  return <InquiryContext.Provider value={{ selection, select, reset: () => select(initialSelection) }}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) throw new Error('InquiryProvider is required');
  return context;
}
