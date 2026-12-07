'use client';

import { useInquiry } from './InquiryContext';

export default function LaboratoryInquiryLink() {
  const { select } = useInquiry();

  return (
    <a
      href="#form"
      onClick={() => select({ category: 'lab', product: '', source: '' })}
      className="mt-4 text-[13px] font-extrabold text-accent-dark transition hover:text-accent"
    >
      Запросить оборудование →
    </a>
  );
}
