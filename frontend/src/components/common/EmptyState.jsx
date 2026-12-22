import React from 'react';
import { Sparkles } from 'lucide-react';

const EmptyState = ({ icon: Icon = Sparkles, title, description, actionLabel, onAction }) => (
  <div className="luxury-card rounded-2xl p-10 text-center max-w-lg mx-auto my-6">
    <div className="w-14 h-14 mx-auto rounded-full bg-[#FFF8EF] border border-[#D4A33B]/50 flex items-center justify-center text-[#4A001D] mb-4">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="font-display text-xl font-semibold text-[#4A001D] mb-2">{title}</h3>
    {description && <p className="text-sm text-[#5C444A] mb-5">{description}</p>}
    {actionLabel && onAction && (
      <button onClick={onAction} className="btn-royal px-5 py-2.5 rounded-full text-sm font-medium">
        {actionLabel}
      </button>
    )}
  </div>
);

export default EmptyState;
