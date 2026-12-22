import React from 'react';

const StatCard = ({ title, value, subtitle, icon: Icon, trend, accent = 'maroon' }) => {
  return (
    <div className="luxury-card rounded-2xl p-5 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider font-medium text-[#5C444A] mb-1.5 truncate">
          {title}
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A001D] leading-tight">
          {value}
        </h3>
        {(subtitle || trend) && (
          <div className="flex items-center gap-2 mt-2 text-xs">
            {trend && (
              <span
                className={`font-medium px-1.5 py-0.5 rounded ${
                  trend.startsWith('+')
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-rose-50 text-rose-700'
                }`}
              >
                {trend}
              </span>
            )}
            {subtitle && <span className="text-[#5C444A] truncate">{subtitle}</span>}
          </div>
        )}
      </div>
      {Icon && (
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
            accent === 'gold'
              ? 'bg-[#FFF8EF] border-[#D4A33B]/60 text-[#B07E1E]'
              : 'bg-[#4A001D] border-[#D4A33B]/50 text-[#E8C77B]'
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
};

export default StatCard;
