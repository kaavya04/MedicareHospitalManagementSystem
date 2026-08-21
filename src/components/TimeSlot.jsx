import React from 'react';
import { Clock, Check } from 'lucide-react';

export default function TimeSlot({
  slot,
  isSelected,
  onSelect,
  isAvailable = true
}) {
  return (
    <button
      type="button"
      disabled={!isAvailable}
      onClick={() => onSelect(slot)}
      className={`relative flex items-center justify-between px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border ${
        isSelected
          ? 'bg-[#4B6BFB] text-white border-[#4B6BFB] shadow-md shadow-[#4B6BFB]/25 scale-[1.02]'
          : 'bg-white hover:bg-[#F8FAFC] text-[#1E293B] border-[#E2E8F0] hover:border-[#CBD5E1]'
      }`}
    >
      <div className="flex items-center gap-2">
        <Clock className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-[#64748B]'}`} />
        <span>{slot}</span>
      </div>

      {isSelected && (
        <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
          <Check className="w-3 h-3 text-white stroke-[3]" />
        </div>
      )}
    </button>
  );
}
