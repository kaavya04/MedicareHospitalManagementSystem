import React from 'react';
import { Filter, RotateCcw, Check, Sparkles } from 'lucide-react';
import { SPECIALTIES, LOCATIONS } from '../data/doctors';
import Button from './Button';

export default function DoctorFilter({
  filters,
  onChange,
  onReset,
  totalResults = 0
}) {
  const handleSpecialtyChange = (spec) => {
    onChange({
      ...filters,
      specialty: filters.specialty === spec ? 'All' : spec
    });
  };

  const handleLocationChange = (loc) => {
    onChange({
      ...filters,
      location: loc
    });
  };

  const handleExperienceChange = (exp) => {
    onChange({
      ...filters,
      experience: filters.experience === exp ? 'All' : exp
    });
  };

  const handleRatingChange = (rating) => {
    onChange({
      ...filters,
      minRating: filters.minRating === rating ? 0 : rating
    });
  };

  const handleAvailabilityChange = (avail) => {
    onChange({
      ...filters,
      availability: filters.availability === avail ? 'All' : avail
    });
  };

  const handleFeeChange = (maxFee) => {
    onChange({
      ...filters,
      maxFee: Number(maxFee)
    });
  };

  const experienceOptions = [
    { label: 'Any Experience', value: 'All' },
    { label: '5+ Years', value: '5' },
    { label: '10+ Years', value: '10' },
    { label: '15+ Years', value: '15' }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#EBF0FE] text-[#3858EA] rounded-xl">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#1E293B] font-['Outfit']">Filters & Criteria</h3>
            <p className="text-[11px] text-[#64748B]">{totalResults} physicians found</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-[#64748B] hover:text-[#4B6BFB] flex items-center gap-1 font-medium hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Specialty Filter */}
      <div className="space-y-2.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B]">
          Specialty
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleSpecialtyChange('All')}
            className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all ${
              filters.specialty === 'All'
                ? 'bg-[#4B6BFB] text-white border-[#4B6BFB] shadow-xs'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-white'
            }`}
          >
            All Specialties
          </button>
          {SPECIALTIES.map((spec) => (
            <button
              key={spec.id}
              type="button"
              onClick={() => handleSpecialtyChange(spec.name)}
              className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all ${
                filters.specialty === spec.name
                  ? 'bg-[#4B6BFB] text-white border-[#4B6BFB] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-white'
              }`}
            >
              {spec.name}
            </button>
          ))}
        </div>
      </div>

      {/* Location Filter */}
      <div className="space-y-2">
        <label htmlFor="filter-location-select" className="block text-xs font-bold uppercase tracking-wider text-[#64748B]">
          Location / City
        </label>
        <select
          id="filter-location-select"
          value={filters.location}
          onChange={(e) => handleLocationChange(e.target.value)}
          className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-medium text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
        >
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Maximum Consultation Fee Range */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="max-fee-range" className="font-bold uppercase tracking-wider text-[#64748B]">
            Max Fee: ₹{filters.maxFee}
          </label>
          <span className="text-[#94A3B8]">Up to ₹1200</span>
        </div>
        <input
          id="max-fee-range"
          type="range"
          min="400"
          max="1200"
          step="50"
          value={filters.maxFee}
          onChange={(e) => handleFeeChange(e.target.value)}
          className="w-full h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#4B6BFB]"
        />
        <div className="flex justify-between text-[10px] text-[#94A3B8]">
          <span>₹400</span>
          <span>₹800</span>
          <span>₹1200</span>
        </div>
      </div>

      {/* Minimum Experience */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B]">
          Experience
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {experienceOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleExperienceChange(opt.value)}
              className={`text-xs px-2.5 py-1.5 rounded-xl border text-center font-medium transition-all ${
                filters.experience === opt.value
                  ? 'bg-[#EBF0FE] text-[#3858EA] border-[#B8CEFB] font-semibold'
                  : 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:bg-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Availability Status */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B]">
          Doctor Availability
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {['All', 'Available Today', 'Available Tomorrow'].map((avail) => (
            <button
              key={avail}
              type="button"
              onClick={() => handleAvailabilityChange(avail)}
              className={`text-xs px-2.5 py-1.5 rounded-xl border text-center font-medium transition-all ${
                filters.availability === avail
                  ? 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0] font-semibold'
                  : 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:bg-white'
              }`}
            >
              {avail}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B]">
          Minimum Rating
        </label>
        <div className="flex items-center gap-1.5">
          {[4.5, 4.8, 4.9].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => handleRatingChange(rating)}
              className={`flex-1 text-xs py-1.5 rounded-xl border font-semibold transition-all ${
                filters.minRating === rating
                  ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                  : 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:bg-white'
              }`}
            >
              ★ {rating}+
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
