import React from 'react';
import { X } from 'lucide-react';

const ConfirmModal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#24151A]/60 backdrop-blur-sm">
      <div
        className={`w-full ${maxWidth} bg-white rounded-2xl border border-[#D4A33B]/50 shadow-2xl overflow-hidden animate-fade-in-up`}
      >
        <div className="px-6 py-4 bg-[#4A001D] text-[#FFF8EF] flex items-center justify-between border-b border-[#D4A33B]/40">
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-[#E8C77B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 max-h-[80vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default ConfirmModal;
