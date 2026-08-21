import React from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  Building, 
  ShieldCheck, 
  CreditCard,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import Button from './Button';

export default function BookingSummary({
  doctor,
  selectedDate,
  selectedTime,
  consultationType,
  patientName,
  patientPhone,
  onConfirm,
  isProcessing = false
}) {
  const isReady = Boolean(selectedDate && selectedTime && consultationType);
  const serviceFee = 50;
  const platformDiscount = 50;
  const totalAmount = doctor ? doctor.fee + serviceFee - platformDiscount : 0;

  return (
    <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 shadow-md space-y-6 sticky top-28">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B6BFB] bg-[#EBF0FE] px-2.5 py-1 rounded-full">
          Booking Summary
        </span>
        <h3 className="text-xl font-bold text-[#1E293B] mt-2 font-['Outfit']">
          Appointment Details
        </h3>
      </div>

      {doctor && (
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-14 h-14 rounded-2xl object-cover border border-gray-100 shadow-xs"
          />
          <div className="min-w-0">
            <h4 className="font-bold text-sm text-[#1E293B] truncate">{doctor.name}</h4>
            <p className="text-xs text-[#64748B]">{doctor.specialty}</p>
            <p className="text-[11px] text-[#94A3B8] truncate">{doctor.hospital}</p>
          </div>
        </div>
      )}

      {/* Selected booking specifications */}
      <div className="space-y-3 text-xs">
        <div className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2.5 text-[#64748B]">
            <Calendar className="w-4 h-4 text-[#4B6BFB]" />
            <span>Date</span>
          </div>
          <span className="font-semibold text-[#1E293B]">
            {selectedDate || 'Not selected'}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2.5 text-[#64748B]">
            <Clock className="w-4 h-4 text-[#4B6BFB]" />
            <span>Time Slot</span>
          </div>
          <span className="font-semibold text-[#1E293B]">
            {selectedTime || 'Not selected'}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2.5 text-[#64748B]">
            {consultationType === 'Video Consultation' ? (
              <Video className="w-4 h-4 text-[#8B5CF6]" />
            ) : (
              <Building className="w-4 h-4 text-[#10B981]" />
            )}
            <span>Consultation</span>
          </div>
          <span className="font-semibold text-[#1E293B]">
            {consultationType}
          </span>
        </div>

        {patientName && (
          <div className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2.5 text-[#64748B]">
              <UserCheck className="w-4 h-4 text-[#3B66D6]" />
              <span>Patient</span>
            </div>
            <span className="font-semibold text-[#1E293B] truncate max-w-[150px]">
              {patientName}
            </span>
          </div>
        )}
      </div>

      {/* Price breakdown */}
      <div className="pt-4 border-t border-gray-100 space-y-2 text-xs">
        <div className="flex justify-between text-[#64748B]">
          <span>Physician Consultation Fee</span>
          <span>₹{doctor?.fee || 0}</span>
        </div>
        <div className="flex justify-between text-[#64748B]">
          <span>Service & Clinic Charge</span>
          <span>₹{serviceFee}</span>
        </div>
        <div className="flex justify-between text-emerald-600 font-medium">
          <span>MediCare First Booking Promo</span>
          <span>-₹{platformDiscount}</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-200 text-sm font-bold text-[#1E293B]">
          <span>Total Payable</span>
          <span className="text-lg text-[#4B6BFB]">₹{totalAmount}</span>
        </div>
      </div>

      {/* Confirmation Button */}
      <div className="space-y-2">
        <Button
          variant="primary"
          size="lg"
          className="w-full shadow-lg shadow-[#4B6BFB]/20 py-3.5"
          disabled={!isReady || isProcessing}
          onClick={onConfirm}
        >
          {isProcessing ? "Confirming Booking..." : "Confirm Appointment"}
        </Button>
        
        {!isReady && (
          <p className="text-[11px] text-amber-600 flex items-center justify-center gap-1 text-center">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Please pick a date and time slot above</span>
          </p>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] text-[#94A3B8] text-center pt-2">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>100% Guaranteed Slot Confirmation</span>
      </div>
    </div>
  );
}
