import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  Building, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowLeft,
  Sparkles,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';
import TimeSlot from '../components/TimeSlot';
import BookingSummary from '../components/BookingSummary';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { DOCTORS } from '../data/doctors';
import { 
  getStoredAppointments, 
  saveAppointments, 
  getStoredUserProfile 
} from '../data/appointments';

export default function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = DOCTORS.find((d) => d.id === id) || DOCTORS[0];
  const userProfile = getStoredUserProfile();

  // Generate the next 7 days for the date selector
  const availableDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const isoDate = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const fullDay = d.toLocaleDateString('en-US', { weekday: 'long' });
      const dayNum = d.getDate();
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });

      // Check if doctor works on this day
      const isWorkDay = doctor?.availableDays?.includes(fullDay) ?? true;

      dates.push({
        isoDate,
        dayName,
        dayNum,
        monthName,
        fullDay,
        isWorkDay
      });
    }
    return dates;
  }, [doctor]);

  // First available date
  const defaultDate = availableDates.find(d => d.isWorkDay)?.isoDate || availableDates[0]?.isoDate;

  // Booking State
  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [selectedTime, setSelectedTime] = useState(doctor?.availableSlots?.[0] || '10:00 AM');
  const [consultationType, setConsultationType] = useState('In-person'); // 'In-person' | 'Video Consultation'

  // Patient Info State
  const [patientName, setPatientName] = useState(userProfile.name || 'Kaavya Dharsini');
  const [patientPhone, setPatientPhone] = useState(userProfile.phone || '+91 98765 43210');
  const [patientEmail, setPatientEmail] = useState(userProfile.email || 'kaavya.dharsini@example.com');
  const [patientNotes, setPatientNotes] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Group doctor slots into Morning / Afternoon / Evening
  const morningSlots = doctor.availableSlots.filter(s => s.includes('AM'));
  const afternoonEveningSlots = doctor.availableSlots.filter(s => s.includes('PM'));

  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedTime) return;

    setIsProcessing(true);

    setTimeout(() => {
      // Generate randomized mock booking ID
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const bookingId = `MC-${randomNum}`;

      const newBooking = {
        id: bookingId,
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        doctorImage: doctor.image,
        date: selectedDate,
        time: selectedTime,
        consultationType,
        status: "Upcoming",
        fee: doctor.fee,
        patientName: patientName || 'Kaavya Dharsini',
        patientPhone: patientPhone || '+91 98765 43210',
        patientEmail: patientEmail || 'kaavya.dharsini@example.com',
        notes: patientNotes || 'Routine consultation.',
        hospital: doctor.hospital,
        createdAt: new Date().toISOString()
      };

      // Save to localStorage
      const existing = getStoredAppointments();
      const updated = [newBooking, ...existing];
      saveAppointments(updated);

      setIsProcessing(false);
      setConfirmedBooking(newBooking);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.warn('Confetti error:', err);
      }
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(`/doctors/${doctor.id}`)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#64748B] hover:text-[#4B6BFB] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {doctor.name}</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-[#64748B]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Instant Booking Mode</span>
        </div>
      </div>

      {/* Main Grid: Wizard Form on Left, Summary Card on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: Date, Time, Consultation Type, Patient Details */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* 1. Doctor Header Mini-Banner */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 shadow-sm flex items-start gap-4">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-gray-100 shadow-xs shrink-0"
            />
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-bold text-[#4B6BFB] bg-[#EBF0FE] px-2.5 py-0.5 rounded-full">
                {doctor.specialty}
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-[#1E293B] mt-1 truncate font-['Outfit']">
                {doctor.name}
              </h2>
              <p className="text-xs text-[#64748B] flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#D84C62] shrink-0" />
                <span className="truncate">{doctor.hospital}</span>
              </p>
            </div>
          </div>

          {/* 2. Select Date */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#EBF0FE] text-[#3858EA] flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E293B] font-['Outfit']">
                    Select Appointment Date
                  </h3>
                  <p className="text-xs text-[#64748B]">Choose an upcoming day this week</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#4B6BFB]">
                {selectedDate}
              </span>
            </div>

            {/* Horizontal Date Picker Cards */}
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-2">
              {availableDates.map((d) => {
                const isSelected = selectedDate === d.isoDate;
                return (
                  <button
                    key={d.isoDate}
                    type="button"
                    disabled={!d.isWorkDay}
                    onClick={() => setSelectedDate(d.isoDate)}
                    className={`flex flex-col items-center justify-center py-3 px-1.5 rounded-2xl border transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                      isSelected
                        ? 'bg-[#4B6BFB] text-white border-[#4B6BFB] shadow-md shadow-[#4B6BFB]/25 scale-105'
                        : 'bg-[#F8FAFC] hover:bg-white text-[#1E293B] border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-blue-100' : 'text-[#64748B]'}`}>
                      {d.dayName}
                    </span>
                    <span className="text-base sm:text-lg font-black my-0.5">
                      {d.dayNum}
                    </span>
                    <span className={`text-[10px] ${isSelected ? 'text-blue-100' : 'text-[#94A3B8]'}`}>
                      {d.monthName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Select Consultation Type */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#1E293B] font-['Outfit']">
                  Consultation Mode
                </h3>
                <p className="text-xs text-[#64748B]">Choose how you would like to connect</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <button
                type="button"
                onClick={() => setConsultationType('In-person')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                  consultationType === 'In-person'
                    ? 'bg-[#EEFAF5] border-[#248A63] shadow-sm ring-2 ring-[#248A63]/20'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${consultationType === 'In-person' ? 'bg-[#248A63] text-white' : 'bg-gray-100 text-gray-600'}`}>
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1E293B]">In-person Visit</h4>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                    Consult at {doctor.hospital}.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setConsultationType('Video Consultation')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                  consultationType === 'Video Consultation'
                    ? 'bg-[#F4EFFE] border-[#7645D9] shadow-sm ring-2 ring-[#7645D9]/20'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${consultationType === 'Video Consultation' ? 'bg-[#7645D9] text-white' : 'bg-gray-100 text-gray-600'}`}>
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1E293B]">Video Consultation</h4>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                    High-definition encrypted video call from home.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* 4. Select Time Slot */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center font-bold text-xs">
                  3
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E293B] font-['Outfit']">
                    Select Time Slot
                  </h3>
                  <p className="text-xs text-[#64748B]">Slots available for {selectedDate}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                {selectedTime}
              </span>
            </div>

            {morningSlots.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Morning Sessions
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {morningSlots.map((slot) => (
                    <TimeSlot
                      key={slot}
                      slot={slot}
                      isSelected={selectedTime === slot}
                      onSelect={setSelectedTime}
                    />
                  ))}
                </div>
              </div>
            )}

            {afternoonEveningSlots.length > 0 && (
              <div className="space-y-2 pt-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Afternoon & Evening Sessions
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {afternoonEveningSlots.map((slot) => (
                    <TimeSlot
                      key={slot}
                      slot={slot}
                      isSelected={selectedTime === slot}
                      onSelect={setSelectedTime}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 5. Patient Information Details */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FFF6EB] text-[#C96B1E] flex items-center justify-center font-bold text-xs">
                4
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#1E293B] font-['Outfit']">
                  Patient Information
                </h3>
                <p className="text-xs text-[#64748B]">Appointment confirmation will be issued for this patient</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Full Name
                </label>
                <div className="flex items-center bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2.5">
                  <User className="w-4 h-4 text-[#94A3B8] mr-2 shrink-0" />
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full bg-transparent text-xs font-semibold text-[#1E293B] focus:outline-none"
                    placeholder="Patient Name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Phone Number
                </label>
                <div className="flex items-center bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2.5">
                  <Phone className="w-4 h-4 text-[#94A3B8] mr-2 shrink-0" />
                  <input
                    type="tel"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full bg-transparent text-xs font-semibold text-[#1E293B] focus:outline-none"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Email Address
                </label>
                <div className="flex items-center bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2.5">
                  <Mail className="w-4 h-4 text-[#94A3B8] mr-2 shrink-0" />
                  <input
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    className="w-full bg-transparent text-xs font-semibold text-[#1E293B] focus:outline-none"
                    placeholder="patient@example.com"
                    required
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Reason for Visit / Symptoms (Optional)
                </label>
                <textarea
                  rows="2"
                  value={patientNotes}
                  onChange={(e) => setPatientNotes(e.target.value)}
                  placeholder="e.g. Mild chest pressure, routine annual consultation, follow-up after blood tests..."
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 text-xs text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Sticky Booking Summary */}
        <div className="lg:col-span-4">
          <BookingSummary
            doctor={doctor}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            consultationType={consultationType}
            patientName={patientName}
            patientPhone={patientPhone}
            onConfirm={handleConfirmBooking}
            isProcessing={isProcessing}
          />
        </div>
      </div>

      {/* Confirmation Success Modal */}
      {confirmedBooking && (
        <Modal
          isOpen={true}
          onClose={() => navigate('/appointments')}
          maxWidth="max-w-md"
          showClose={false}
        >
          <div className="text-center space-y-5 py-2">
            <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
            </div>

            <div>
              <span className="text-xs font-bold text-[#15803D] bg-[#DCFCE7] px-3 py-1 rounded-full uppercase tracking-wider">
                Booking Confirmed!
              </span>
              <h3 className="text-2xl font-black text-[#1E293B] mt-2 font-['Outfit']">
                Appointment Scheduled
              </h3>
              <p className="text-xs text-[#64748B] mt-1">
                Booking ID: <strong className="text-[#1E293B] font-mono">{confirmedBooking.id}</strong>
              </p>
            </div>

            {/* Breakdown card in modal */}
            <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-gray-100 text-left space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-[#64748B]">Physician:</span>
                <strong className="text-[#1E293B]">{confirmedBooking.doctorName}</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-[#64748B]">Specialty:</span>
                <span className="text-[#1E293B] font-medium">{confirmedBooking.specialty}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-[#64748B]">Date & Time:</span>
                <span className="text-[#1E293B] font-medium">{confirmedBooking.date} at {confirmedBooking.time}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-[#64748B]">Consultation Mode:</span>
                <span className="text-[#4B6BFB] font-bold">{confirmedBooking.consultationType}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#64748B]">Patient Name:</span>
                <span className="text-[#1E293B] font-medium">{confirmedBooking.patientName}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => navigate('/appointments')}
              >
                Go to My Appointments
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate('/doctors')}
              >
                Book Another Appointment
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
