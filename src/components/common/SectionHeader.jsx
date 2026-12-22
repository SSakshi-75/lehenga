import React from 'react';

const SectionHeader = ({ eyebrow, title, subtitle, align = 'center', light = false }) => {
  const isCenter = align === 'center';
  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-xl'} mb-10`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase mb-2.5 ${
            light ? 'text-[#E8C77B]' : 'text-[#A07219]'
          }`}
        >
          <span className={`h-px w-6 ${light ? 'bg-[#E8C77B]' : 'bg-[#D4A33B]'}`} />
          {eyebrow}
          {isCenter && <span className={`h-px w-6 ${light ? 'bg-[#E8C77B]' : 'bg-[#D4A33B]'}`} />}
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-semibold leading-tight ${
          light ? 'text-[#FFF8EF]' : 'text-[#4A001D]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${light ? 'text-[#FFF8EF]/80' : 'text-[#5C444A]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
