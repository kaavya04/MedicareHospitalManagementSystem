import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Video, 
  Building, 
  MapPin, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  RotateCcw,
  Receipt,
  FileText
} from 'lucide-react';
import Button from './Button';
import Modal from './Modal';

export default function AppointmentCard({
  appointment,
  onCancel,
  onViewDetails
}) {
  const navigate = useNavigate();
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancellationReason, setCancellationReason] = useState('Change in schedule');

  const statusStyles = {
    Upcoming: {
      badge: "bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]",
      icon: Clock,
      dot: "bg-emerald-500"
    },
    Completed: {
      badge: "bg-[#E0E7FF] text-[#4338CA] border-[#C7D2FE]",
      icon: CheckCircle2,
      dot: "bg-indigo-500"
    },
    Cancelled: {
      badge: "bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]",
      icon: XCircle,
      dot: "bg-red-500"
    }
  };

  const currentStatus = statusStyles[appointment.status] || statusStyles.Upcoming;

  const handleConfirmCancel = () => {
    onCancel(appointment.id, cancellationReason);
    setCancelModalOpen(false);
  };

  return (
    <>
      <div className="bg-white rounded-3xl border border-[#EEF2F6] hover:border-[#CBD5E1] p-5 sm:p-6 transition-all duration-200 hover:shadow-lg hover:shadow-gray-100 flex flex-col justify-between">
        <div>
          {/* Header Row: Status Badge & Booking ID */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${currentStatus.badge}`}>
                <span className={`w-2 h-2 rounded-full ${currentStatus.dot}`} />
                <span>{appointment.status}</span>
              </span>
              <span className="text-xs font-mono font-bold text-[#64748B] bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                #{appointment.id}
              </span>
            </div>

            <span className="text-xs text-[#94A3B8] font-medium hidden sm:inline">
              Fee: ₹{appointment.fee}
            </span>
          </div>

          {/* Doctor Info */}
          <div className="flex items-start gap-4 mt-4">
            <img
              src={appointment.doctorImage}
              alt={appointment.doctorName}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-gray-100 shadow-xs shrink-0"
            />
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-semibold text-[#4B6BFB] bg-[#EBF0FE] px-2 py-0.5 rounded-md">
                {appointment.specialty}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#1E293B] mt-1 truncate font-['Outfit']">
                {appointment.doctorName}
              </h3>
              <p className="text-xs text-[#64748B] flex items-center gap-1 mt-1 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#D84C62] shrink-0" />
                <span className="truncate">{appointment.hospital}</span>
              </p>
            </div>
          </div>

          {/* Appointment Timing & Modality Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4 p-3 bg-[#F8FAFC] rounded-2xl border border-gray-100 text-xs">
            <div className="flex items-center gap-2 text-[#475569]">
              <Calendar className="w-4 h-4 text-[#4B6BFB] shrink-0" />
              <div>
                <span className="block text-[10px] text-[#94A3B8] uppercase font-bold">Date</span>
                <span className="font-semibold text-[#1E293B]">{appointment.date}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[#475569]">
              <Clock className="w-4 h-4 text-[#4B6BFB] shrink-0" />
              <div>
                <span className="block text-[10px] text-[#94A3B8] uppercase font-bold">Time</span>
                <span className="font-semibold text-[#1E293B]">{appointment.time}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[#475569]">
              {appointment.consultationType === 'Video Consultation' ? (
                <Video className="w-4 h-4 text-[#8B5CF6] shrink-0" />
              ) : (
                <Building className="w-4 h-4 text-[#10B981] shrink-0" />
              )}
              <div>
                <span className="block text-[10px] text-[#94A3B8] uppercase font-bold">Type</span>
                <span className="font-semibold text-[#1E293B]">{appointment.consultationType}</span>
              </div>
            </div>
          </div>

          {/* Cancellation reason if cancelled */}
          {appointment.status === 'Cancelled' && appointment.cancellationReason && (
            <div className="mt-3 p-2.5 bg-[#FEF2F2] border border-[#FEE2E2] rounded-xl text-xs text-[#991B1B] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
              <span>Reason: {appointment.cancellationReason}</span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails(appointment)}
            icon={Eye}
          >
            View Details
          </Button>

          <div className="flex items-center gap-2">
            {appointment.status === 'Upcoming' && (
              <Button
                variant="danger"
                size="sm"
                onClick={() => setCancelModalOpen(true)}
              >
                Cancel Slot
              </Button>
            )}

            {appointment.status === 'Completed' && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate(`/book/${appointment.doctorId}`)}
                icon={RotateCcw}
              >
                Book Follow-Up
              </Button>
            )}

            {appointment.status === 'Cancelled' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate(`/book/${appointment.doctorId}`)}
              >
                Rebook Appointment
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        title="Cancel Appointment"
        subtitle={`Booking #${appointment.id} with ${appointment.doctorName}`}
      >
        <div className="space-y-4">
          <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-red-900">Are you sure you want to cancel?</h4>
              <p className="text-xs text-red-700 mt-1 leading-relaxed">
                Cancelling will release your reserved slot on <strong>{appointment.date} at {appointment.time}</strong>. You can rebook at any time.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="cancel-reason-select" className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
              Reason for Cancellation
            </label>
            <select
              id="cancel-reason-select"
              value={cancellationReason}
              onChange={(e) => setCancellationReason(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-red-200"
            >
              <option value="Change in schedule">Change in schedule</option>
              <option value="Health improved / Not needed">Health improved / Not needed</option>
              <option value="Travel conflict">Travel conflict</option>
              <option value="Booked another specialist">Booked another specialist</option>
              <option value="Prefer video consultation instead">Prefer video consultation instead</option>
              <option value="Other reason">Other reason</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
            <Button variant="outline" onClick={() => setCancelModalOpen(false)}>
              Keep Appointment
            </Button>
            <Button variant="danger" onClick={handleConfirmCancel}>
              Confirm Cancellation
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
