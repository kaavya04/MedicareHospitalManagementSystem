import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Star, 
  CalendarCheck, 
  Users, 
  Sparkles,
  ArrowRight,
  Heart
} from 'lucide-react';
import SearchBar from './SearchBar';
import Button from './Button';

export default function Hero() {
  const navigate = useNavigate();

  const handleHeroSearch = ({ query, specialty, location }) => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (specialty && specialty !== 'All Specialties') params.set('specialty', specialty);
    if (location && location !== 'All Locations') params.set('location', location);
    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F4FF] via-[#F8F9FE] to-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Pastel Blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-[#E0E7FF]/40 to-[#FCE7F3]/40 blur-3xl -z-10 rounded-full pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#DCFCE7]/30 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headings & Search */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-xs text-xs font-semibold text-[#4B6BFB]">
              <Sparkles className="w-3.5 h-3.5 text-[#4B6BFB]" />
              <span>India's Leading Healthcare Appointment Network</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1E293B] tracking-tight leading-[1.15] font-['Outfit']">
              Your Health, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#4B6BFB] to-[#7C3AED] bg-clip-text text-transparent">
                Our Priority
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#64748B] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Find trusted doctors and book your appointment easily. Access leading cardiologists, pediatricians, dermatologists, and surgeons with instant slot confirmation.
            </p>

            {/* Embedded Search Form */}
            <div className="pt-2">
              <SearchBar onSearch={handleHeroSearch} />
            </div>

            {/* Quick Metrics */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10 text-xs text-[#64748B]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center font-bold">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-bold text-sm text-[#1E293B]">50,000+</span>
                  <span>Happy Patients</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center font-bold">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <span className="block font-bold text-sm text-[#1E293B]">4.9 / 5.0</span>
                  <span>Average Rating</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center font-bold">
                  <CalendarCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-bold text-sm text-[#1E293B]">Instant</span>
                  <span>Confirmed Slots</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Doctor Showcase & Pastel Cards */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Doctor Main Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-tr from-[#EBF0FE] to-[#F5E8FE] aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=900"
                  alt="Senior Physician"
                  className="w-full h-full object-cover object-top"
                />

                {/* Bottom Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#181E34]/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="inline-block px-2.5 py-0.5 bg-[#4B6BFB] text-white text-[11px] font-semibold rounded-full mb-1">
                    Chief of Medicine
                  </span>
                  <h3 className="text-xl font-bold font-['Outfit']">Dr. Arjun Kumar</h3>
                  <p className="text-xs text-blue-100 mt-0.5">MediCare Family Wellness Institute</p>
                </div>
              </div>

              {/* Floating Badge 1: Top Right (Verified Specialist) */}
              <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce-slow">
                <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#1E293B]">100% Verified</h4>
                  <p className="text-[10px] text-[#64748B]">Board-certified doctors</p>
                </div>
              </div>

              {/* Floating Badge 2: Bottom Left (Video / Clinic Slots) */}
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#1E293B]">4.9 Star Ratings</h4>
                  <p className="text-[10px] text-[#64748B]">from 2,500+ reviews</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
