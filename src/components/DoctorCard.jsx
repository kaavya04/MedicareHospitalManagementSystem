import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Star, 
  MapPin, 
  Clock, 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import Button from './Button';

export default function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  const handleBookNow = (e) => {
    e.stopPropagation();
    navigate(`/book/${doctor.id}`);
  };

  const handleViewProfile = () => {
    navigate(`/doctors/${doctor.id}`);
  };

  return (
    <div 
      onClick={handleViewProfile}
      className="group bg-white rounded-3xl border border-[#EEF2F6] hover:border-[#CBD5E1] p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#4B6BFB]/5 flex flex-col justify-between cursor-pointer relative"
    >
      {/* Top section with Doctor photo & badges */}
      <div>
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border-2 border-white shadow-md group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute -bottom-1.5 -right-1.5 bg-[#DCFCE7] text-[#15803D] border border-white p-1 rounded-full shadow-xs" title="Verified Physician">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4B6BFB] bg-[#EBF0FE] px-2.5 py-0.5 rounded-full">
                {doctor.specialty}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 rounded-full">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{doctor.rating}</span>
                <span className="text-[#92400E] font-normal text-[10px]">({doctor.reviews})</span>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-[#1E293B] group-hover:text-[#4B6BFB] transition-colors mt-1.5 truncate font-['Outfit']">
              {doctor.name}
            </h3>

            <p className="text-xs text-[#64748B] flex items-center gap-1 mt-1 truncate">
              <GraduationCap className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
              <span>{doctor.qualification}</span>
            </p>

            <p className="text-xs text-[#64748B] flex items-center gap-1 mt-1">
              <Briefcase className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
              <span>{doctor.experience} experience</span>
            </p>
          </div>
        </div>

        {/* Location & Hospital Info */}
        <div className="mt-4 pt-3 border-t border-gray-100 space-y-1.5 text-xs text-[#64748B]">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#D84C62] shrink-0" />
            <span className="truncate">{doctor.hospital}</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#94A3B8]">{doctor.location}</span>
            <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              {doctor.availability}
            </span>
          </div>
        </div>
      </div>

      {/* Pricing & Booking CTA */}
      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[10px] uppercase font-bold text-[#94A3B8] tracking-wider">
            Consultation Fee
          </span>
          <span className="text-base font-black text-[#1E293B]">
            ₹{doctor.fee}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              handleViewProfile();
            }}
          >
            Profile
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleBookNow}
            icon={Calendar}
          >
            Book Slot
          </Button>
        </div>
      </div>
    </div>
  );
}
