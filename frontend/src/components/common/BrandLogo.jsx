import React from 'react';
import raniLogo from '../../assets/logos/logo.png';

/**
 * Official RANI brand logo component.
 * Uses the exact supplied PNG logo asset without modifying or redesigning it.
 */
const BrandLogo = ({ size = 'md', className = '', roundedBg = false }) => {
  const sizes = {
    sm: 'h-12',
    md: 'h-18',
    lg: 'h-24',
    xl: 'h-32',
  };

  if (roundedBg) {
    return (
      <div
        className={`inline-flex items-center justify-center bg-white rounded-xl px-2.5 py-1 border border-[#D4A33B]/40 shadow-sm ${className}`}
      >
        <img
          src={raniLogo}
          alt="RANI – Rent. Celebrate. Repeat."
          className={`${sizes[size] || sizes.md} w-auto object-contain select-none`}
        />
      </div>
    );
  }

  return (
    <img
      src={raniLogo}
      alt="RANI – Rent. Celebrate. Repeat."
      className={`${sizes[size] || sizes.md} w-auto object-contain select-none ${className}`}
    />
  );
};

export default BrandLogo;
