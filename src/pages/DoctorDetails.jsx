import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Star, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowLeft, 
  Languages, 
  ShieldCheck, 
  Building, 
  Video, 
  HeartHandshake,
  Sparkles
} from 'lucide-react';
import Button from '../components/Button';
import { DOCTORS } from '../data/doctors';

export default function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = DOCTORS.find((d) => d.id === id) || DOCTORS[0];

  if (!doctor) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Doctor Not Found</h2>
        <p className="text-sm text-gray-500">The physician profile you requested could not be located.</p>
        <Button variant="primary" onClick={() => navigate('/doctors')}>
          Back to Doctors Catalog
        </Button>
      </div>
    );
  }

  const handleBookSlot = () => {
    navigate(`/book/${doctor.id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Breadcrumb / Back Link */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/doctors')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#64748B] hover:text-[#4B6BFB] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Doctors</span>
        </button>

        <span className="text-xs text-[#94A3B8] font-medium hidden sm:inline">
          Specialty: <strong className="text-[#4B6BFB]">{doctor.specialty}</strong>
        </span>
      </div>

      {/* Main Header Profile Card */}
      <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#EEF2FE]/50 to-transparent -z-0 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Doctor Image */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl object-cover object-top border-4 border-white shadow-xl"
              />
              <div className="absolute -bottom-3 -right-3 bg-[#DCFCE7] text-[#15803D] border-2 border-white px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Doctor</span>
              </div>
            </div>
          </div>

          {/* Doctor Core Info */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#4B6BFB] bg-[#EBF0FE] px-3 py-1 rounded-full">
                {doctor.specialty}
              </span>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#D97706] bg-[#FEF3C7] px-3 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{doctor.rating}</span>
                <span className="text-[#92400E] font-normal">({doctor.reviews} verified reviews)</span>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                {doctor.availability}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E293B] font-['Outfit']">
              {doctor.name}
            </h1>

            <p className="text-xs sm:text-sm text-[#475569] font-medium flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#4B6BFB] shrink-0" />
              <span>{doctor.qualification}</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#64748B]">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-[#D84C62] shrink-0" />
                <span>{doctor.hospital}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#4B6BFB] shrink-0" />
                <span>{doctor.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>{doctor.experience} Clinical Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                <span>Speaks: {doctor.languages?.join(', ')}</span>
              </div>
            </div>

            {/* Pricing & CTA Button */}
            <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  Consultation Fee
                </span>
                <span className="text-2xl font-black text-[#1E293B]">
                  ₹{doctor.fee}
                </span>
                <span className="text-xs text-[#64748B] ml-1.5">per appointment</span>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleBookSlot}
                  icon={Calendar}
                  className="shadow-lg shadow-[#4B6BFB]/20"
                >
                  Book Appointment Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Section: Doctor Details & Available Timings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Biography, Expertise, Education & Awards */}
        <div className="lg:col-span-8 space-y-6">
          {/* About Physician */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-[#1E293B] font-['Outfit'] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#4B6BFB]" />
              <span>About {doctor.name}</span>
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              {doctor.about}
            </p>
          </div>

          {/* Areas of Expertise */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-[#1E293B] font-['Outfit']">
              Areas of Specialization & Clinical Expertise
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {doctor.expertise?.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-gray-100 text-xs font-semibold text-[#334155]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Qualifications */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-[#1E293B] font-['Outfit'] flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#8B5CF6]" />
              <span>Education & Medical Training</span>
            </h3>
            <ul className="space-y-3 pt-1 text-xs sm:text-sm text-[#475569]">
              {doctor.education?.map((edu, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 bg-[#FBF9FE] border border-[#F1E8FC] rounded-2xl">
                  <div className="w-2 h-2 rounded-full bg-[#8B5CF6] mt-2 shrink-0" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Awards & Honors */}
          {doctor.awards && doctor.awards.length > 0 && (
            <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-[#1E293B] font-['Outfit'] flex items-center gap-2">
                <Award className="w-5 h-5 text-[#F59E0B]" />
                <span>Awards & Recognitions</span>
              </h3>
              <ul className="space-y-3 pt-1 text-xs sm:text-sm text-[#475569]">
                {doctor.awards.map((award, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 bg-[#FFFDF5] border border-[#FEF3C7] rounded-2xl">
                    <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2 shrink-0" />
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column: Weekly Schedule & Fast Booking Card */}
        <div className="lg:col-span-4 space-y-6 sticky top-28">
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 shadow-md space-y-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#4B6BFB] bg-[#EBF0FE] px-2.5 py-0.5 rounded-full">
                Weekly Schedule
              </span>
              <h3 className="text-lg font-bold text-[#1E293B] mt-1.5 font-['Outfit']">
                Available Consulting Days
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => {
                const isAvailable = doctor.availableDays?.includes(day);
                return (
                  <span
                    key={day}
                    className={`text-xs px-3 py-1.5 rounded-xl font-semibold border ${
                      isAvailable
                        ? 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]'
                        : 'bg-gray-50 text-gray-400 border-gray-100 line-through opacity-60'
                    }`}
                  >
                    {day}
                  </span>
                );
              })}
            </div>

            <div className="pt-3 border-t border-gray-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                Standard Time Slots
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {doctor.availableSlots?.map((slot) => (
                  <div
                    key={slot}
                    className="p-2.5 bg-[#F8FAFC] border border-gray-100 rounded-xl text-xs font-medium text-[#334155] flex items-center gap-1.5"
                  >
                    <Clock className="w-3.5 h-3.5 text-[#4B6BFB]" />
                    <span>{slot}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                className="w-full shadow-md"
                onClick={handleBookSlot}
              >
                Proceed to Book Slot
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
