import React from 'react';

const FormField = ({
  label,
  error,
  required = false,
  type = 'text',
  as = 'input',
  options = [],
  className = '',
  ...props
}) => {
  const baseClass = `w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-[#24151A] placeholder:text-[#5C444A]/50 focus:outline-none transition-colors ${
    error ? 'border-rose-400 focus:border-rose-500' : 'border-[#E9D8C0] focus:border-[#D4A33B]'
  }`;

  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-medium text-[#4A001D] mb-1.5 tracking-wide">
          {label} {required && <span className="text-rose-600">*</span>}
        </label>
      )}
      {as === 'textarea' ? (
        <textarea className={`${baseClass} min-h-[96px] resize-y`} {...props} />
      ) : as === 'select' ? (
        <select className={baseClass} {...props}>
          {options.map((opt) =>
            typeof opt === 'string' ? (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ) : (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            )
          )}
        </select>
      ) : (
        <input type={type} className={baseClass} {...props} />
      )}
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
};

export default FormField;
