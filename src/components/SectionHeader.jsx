import React from 'react';

// "01 — Bearings" eyebrow + big serif title
const SectionHeader = ({ number, label, title, children }) => (
  <div className="mb-14 md:mb-20">
    <p data-reveal className="eyebrow">{number} — {label}</p>
    <h2 data-reveal="0.08" className="font-serif font-light text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-[-0.02em] mt-4">
      {title}
    </h2>
    {children && <div data-reveal="0.16" className="mt-5 text-ink/60 max-w-xl">{children}</div>}
  </div>
);

export default SectionHeader;
