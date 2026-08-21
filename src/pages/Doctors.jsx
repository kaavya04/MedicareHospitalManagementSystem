import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Stethoscope, 
  X, 
  RotateCcw,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import DoctorFilter from '../components/DoctorFilter';
import Button from '../components/Button';
import { DOCTORS } from '../data/doctors';

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('recommended'); // 'recommended', 'rating', 'experience', 'fee'

  const [filters, setFilters] = useState({
    specialty: searchParams.get('specialty') || 'All',
    location: searchParams.get('location') || 'All Locations',
    experience: 'All',
    minRating: 0,
    availability: 'All',
    maxFee: 1200
  });

  // Sync state when URL params change
  useEffect(() => {
    const q = searchParams.get('q') || '';
    const spec = searchParams.get('specialty') || 'All';
    const loc = searchParams.get('location') || 'All Locations';
    setSearchQuery(q);
    setFilters(prev => ({
      ...prev,
      specialty: spec,
      location: loc
    }));
  }, [searchParams]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilters({
      specialty: 'All',
      location: 'All Locations',
      experience: 'All',
      minRating: 0,
      availability: 'All',
      maxFee: 1200
    });
    setSortBy('recommended');
    setSearchParams({});
  };

  // Filtered & Sorted Doctors
  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = doc.name.toLowerCase().includes(q);
        const matchesSpec = doc.specialty.toLowerCase().includes(q);
        const matchesHospital = doc.hospital.toLowerCase().includes(q);
        const matchesExpertise = doc.expertise.some(e => e.toLowerCase().includes(q));
        if (!matchesName && !matchesSpec && !matchesHospital && !matchesExpertise) {
          return false;
        }
      }

      // 2. Specialty
      if (filters.specialty !== 'All') {
        if (doc.specialty.toLowerCase() !== filters.specialty.toLowerCase()) {
          return false;
        }
      }

      // 3. Location
      if (filters.location !== 'All Locations') {
        if (doc.location !== filters.location) {
          return false;
        }
      }

      // 4. Experience
      if (filters.experience !== 'All') {
        const expNum = parseInt(doc.experience, 10) || 0;
        const requiredExp = parseInt(filters.experience, 10) || 0;
        if (expNum < requiredExp) {
          return false;
        }
      }

      // 5. Rating
      if (filters.minRating > 0) {
        if (doc.rating < filters.minRating) {
          return false;
        }
      }

      // 6. Availability
      if (filters.availability !== 'All') {
        if (doc.availability !== filters.availability) {
          return false;
        }
      }

      // 7. Max Fee
      if (doc.fee > filters.maxFee) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'experience') {
        const expA = parseInt(a.experience, 10) || 0;
        const expB = parseInt(b.experience, 10) || 0;
        return expB - expA;
      }
      if (sortBy === 'fee') {
        return a.fee - b.fee;
      }
      // 'recommended'
      if (a.isRecommended && !b.isRecommended) return -1;
      if (!a.isRecommended && b.isRecommended) return 1;
      return b.rating - a.rating;
    });
  }, [searchQuery, filters, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#EBF0FE] via-[#F4EFFE] to-[#FAF5FF] rounded-3xl p-6 sm:p-10 border border-[#E2E8F0]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#4B6BFB] text-xs font-semibold mb-3 shadow-xs">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Discover Top Healthcare Professionals</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1E293B] font-['Outfit']">
            Find & Book Trusted Doctors
          </h1>
          <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
            Search certified specialists, check qualifications, verify patient reviews, and book in-person or video consultations.
          </p>
        </div>

        {/* Big Search Input */}
        <div className="mt-6 relative">
          <div className="relative flex items-center bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-1.5 focus-within:ring-2 focus-within:ring-[#4B6BFB]/30 focus-within:border-[#4B6BFB]">
            <Search className="w-5 h-5 text-[#94A3B8] ml-3 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                const params = new URLSearchParams(searchParams);
                if (e.target.value) params.set('q', e.target.value);
                else params.delete('q');
                setSearchParams(params);
              }}
              placeholder="Search doctors by name, specialty (e.g. Cardiologist), or clinical symptom..."
              className="w-full bg-transparent px-3 py-2.5 text-sm text-[#1E293B] font-medium placeholder-[#94A3B8] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  const params = new URLSearchParams(searchParams);
                  params.delete('q');
                  setSearchParams(params);
                }}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg mr-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#CBD5E1] text-[#334155] rounded-xl text-xs font-semibold shadow-xs"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#4B6BFB]" />
            <span>Filters ({filters.specialty !== 'All' ? 'Active' : 'All'})</span>
          </button>

          <span className="text-xs sm:text-sm font-semibold text-[#64748B]">
            Showing <strong className="text-[#1E293B]">{filteredDoctors.length}</strong> available doctors
          </span>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <label htmlFor="sort-by-select" className="text-xs font-semibold text-[#64748B] flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>Sort by:</span>
          </label>
          <select
            id="sort-by-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-[#CBD5E1] rounded-xl px-3 py-2 text-xs font-semibold text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20 cursor-pointer shadow-xs"
          >
            <option value="recommended">Recommended First</option>
            <option value="rating">Highest Rated</option>
            <option value="experience">Most Experienced</option>
            <option value="fee">Lowest Consultation Fee</option>
          </select>
        </div>
      </div>

      {/* Main Content Layout: Sidebar Filter + Doctor Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-4 sticky top-28">
          <DoctorFilter
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
            totalResults={filteredDoctors.length}
          />
        </div>

        {/* Doctor Grid List */}
        <div className="lg:col-span-8 space-y-6">
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          ) : (
            /* Friendly Empty State */
            <div className="bg-white rounded-3xl border border-[#EEF2F6] p-10 sm:p-14 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-3xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#1E293B] font-['Outfit']">
                No matching doctors found
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto leading-relaxed">
                We couldn't find any healthcare professionals matching your specific filters or keyword. Try relaxing your fee limit or resetting your search.
              </p>
              <div className="pt-2">
                <Button
                  variant="primary"
                  onClick={handleResetFilters}
                  icon={RotateCcw}
                >
                  Reset All Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Slide-over / Dialog */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-white h-full overflow-y-auto p-5 shadow-2xl z-10 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="font-bold text-base text-[#1E293B]">Filter Doctors</h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <DoctorFilter
              filters={filters}
              onChange={setFilters}
              onReset={handleResetFilters}
              totalResults={filteredDoctors.length}
            />

            <div className="pt-4 border-t border-gray-100">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => setMobileFilterOpen(false)}
              >
                Apply Filters ({filteredDoctors.length} results)
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
