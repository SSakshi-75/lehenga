import React from 'react';
import { Check } from 'lucide-react';
import { BOOKING_STATUS_STEPS } from '../../utils/formatters';

const BookingTimeline = ({ currentStatus = 'Confirmed' }) => {
  const activeIdx = Math.max(
    0,
    BOOKING_STATUS_STEPS.findIndex((s) => s.toLowerCase() === currentStatus.toLowerCase())
  );

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex items-start justify-between min-w-[680px] relative px-2">
        <div className="absolute top-4 left-6 right-6 h-0.5 bg-[#E9D8C0] z-0" />
        <div
          className="absolute top-4 left-6 h-0.5 bg-[#D4A33B] z-0 transition-all duration-500"
          style={{
            width: `${(activeIdx / (BOOKING_STATUS_STEPS.length - 1)) * 92}%`,
          }}
        />
        {BOOKING_STATUS_STEPS.map((step, idx) => {
          const isDone = idx < activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <div key={step} className="relative z-10 flex flex-col items-center w-20 text-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                  isDone
                    ? 'bg-[#4A001D] border-[#D4A33B] text-[#E8C77B]'
                    : isCurrent
                    ? 'bg-[#D4A33B] border-[#4A001D] text-[#24151A] ring-4 ring-[#D4A33B]/25'
                    : 'bg-white border-[#E9D8C0] text-[#5C444A]'
                }`}
              >
                {isDone ? <Check className="w-4 h-4" /> : <span className="text-[11px] font-semibold">{idx + 1}</span>}
              </div>
              <span
                className={`mt-2 text-[10px] leading-tight font-medium ${
                  isCurrent ? 'text-[#4A001D] font-semibold' : isDone ? 'text-[#24151A]' : 'text-[#5C444A]/70'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BookingTimeline;
