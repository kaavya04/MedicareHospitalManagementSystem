import React, { useState } from 'react';
import { Search, Stethoscope, MapPin, ArrowRight } from 'lucide-react';
import { SPECIALTIES, LOCATIONS } from '../data/doctors';
import Button from './Button';

export default function SearchBar({
  initialSearch = '',
  initialSpecialty = 'All Specialties',
  initialLocation = 'All Locations',
  onSearch,
  className = ''
}) {
  const [query, setQuery] = useState(initialSearch);
  const [specialty, setSpecialty] = useState(initialSpecialty);
  const [location, setLocation] = useState(initialLocation);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ query, specialty, location });
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className={`bg-white p-3 sm:p-4 rounded-3xl shadow-xl shadow-[#3B54C4]/5 border border-[#E2E8F0] ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search Doctor Input */}
        <div className="md:col-span-4 relative flex items-center px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] rounded-2xl border border-gray-100 transition-colors">
          <Search className="w-5 h-5 text-[#94A3B8] shrink-0 mr-3" />
          <div className="w-full">
            <label htmlFor="search-input" className="block text-[10px] font-bold tracking-wider uppercase text-[#64748B]">
              Doctor / Condition
            </label>
            <input
              id="search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Dr. Sharma, Cardiology..."
              className="w-full bg-transparent text-sm text-[#1E293B] font-medium placeholder-[#94A3B8] focus:outline-none"
            />
          </div>
        </div>

        {/* Specialty Select */}
        <div className="md:col-span-3 relative flex items-center px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] rounded-2xl border border-gray-100 transition-colors">
          <Stethoscope className="w-5 h-5 text-[#3B66D6] shrink-0 mr-3" />
          <div className="w-full">
            <label htmlFor="specialty-select" className="block text-[10px] font-bold tracking-wider uppercase text-[#64748B]">
              Specialty
            </label>
            <select
              id="specialty-select"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full bg-transparent text-sm text-[#1E293B] font-medium focus:outline-none cursor-pointer"
            >
              <option value="All Specialties">All Specialties</option>
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Location Select */}
        <div className="md:col-span-3 relative flex items-center px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] rounded-2xl border border-gray-100 transition-colors">
          <MapPin className="w-5 h-5 text-[#D84C62] shrink-0 mr-3" />
          <div className="w-full">
            <label htmlFor="location-select" className="block text-[10px] font-bold tracking-wider uppercase text-[#64748B]">
              Location
            </label>
            <select
              id="location-select"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent text-sm text-[#1E293B] font-medium focus:outline-none cursor-pointer"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Action Button */}
        <div className="md:col-span-2">
          <Button
            type="submit"
            variant="primary"
            className="w-full py-3 text-sm shadow-md"
            icon={ArrowRight}
            iconPosition="right"
          >
            Find Doctor
          </Button>
        </div>
      </div>
    </form>
  );
}
