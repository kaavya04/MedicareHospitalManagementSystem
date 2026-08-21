import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  PlusCircle, 
  FileText, 
  Stethoscope,
  Filter,
  RotateCcw,
  Sparkles,
  MapPin,
  Building,
  Video,
  Receipt
} from 'lucide-react';
import AppointmentCard from '../components/AppointmentCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { 
  getStoredAppointments, 
  saveAppointments 
} from '../data/appointments';

export default function MyAppointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('Upcoming'); // 'Upcoming', 'Completed', 'Cancelled'
  const [selectedAppointmentDetails, setSelectedAppointmentDetails] = useState(null);

  useEffect(() => {
    setAppointments(getStoredAppointments());
  }, []);

  const handleCancelAppointment = (id, reason) => {
    const updated = appointments.map((apt) => {
      if (apt.id === id) {
        return {
          ...apt,
          status: 'Cancelled',
          cancellationReason: reason || 'Cancelled by patient.'
        };
      }
      return apt;
    });

    setAppointments(updated);
    saveAppointments(updated);
  };

  const upcomingList = appointments.filter((a) => a.status === 'Upcoming');
  const completedList = appointments.filter((a) => a.status === 'Completed');
  const cancelledList = appointments.filter((a) => a.status === 'Cancelled');

  const currentList = {
    Upcoming: upcomingList,
    Completed: completedList,
    Cancelled: cancelledList
  }[activeTab] || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF0FE] text-[#3858EA] text-xs font-semibold mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>Patient Appointment Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E293B] font-['Outfit']">
            My Appointments
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Track, manage, reschedule, and review all your healthcare appointments in one place.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/doctors')}
          icon={PlusCircle}
        >
          Book New Consultation
        </Button>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 bg-[#F1F5F9] p-1.5 rounded-2xl max-w-md">
        {[
          { key: 'Upcoming', label: 'Upcoming', count: upcomingList.length, color: 'bg-emerald-50 text-emerald-700' },
          { key: 'Completed', label: 'Completed', count: completedList.length, color: 'bg-indigo-50 text-indigo-700' },
          { key: 'Cancelled', label: 'Cancelled', count: cancelledList.length, color: 'bg-red-50 text-red-700' }
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-white text-[#1E293B] shadow-xs'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${isActive ? 'bg-[#EBF0FE] text-[#3858EA]' : 'bg-gray-200 text-gray-600'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Appointments List Grid */}
      {currentList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentList.map((apt) => (
            <AppointmentCard
              key={apt.id}
              appointment={apt}
              onCancel={handleCancelAppointment}
              onViewDetails={setSelectedAppointmentDetails}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-[#EEF2F6] p-10 sm:p-14 text-center space-y-4 shadow-sm max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-3xl bg-[#F0F4FE] text-[#4B6BFB] flex items-center justify-center mx-auto">
            <Calendar className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#1E293B] font-['Outfit']">
            No {activeTab.toLowerCase()} appointments found
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] max-w-sm mx-auto leading-relaxed">
            {activeTab === 'Upcoming' 
              ? "You don't have any scheduled appointments right now. Discover specialists and book an appointment in seconds."
              : `There are currently no appointments in the ${activeTab.toLowerCase()} registry.`}
          </p>
          <div className="pt-2">
            <Button
              variant="primary"
              onClick={() => navigate('/doctors')}
              icon={PlusCircle}
            >
              Book an Appointment
            </Button>
          </div>
        </div>
      )}

      {/* Appointment Details Full Modal */}
      {selectedAppointmentDetails && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedAppointmentDetails(null)}
          title="Appointment Details & Receipt"
          subtitle={`Booking Reference: #${selectedAppointmentDetails.id}`}
          maxWidth="max-w-lg"
        >
          <div className="space-y-5 text-xs text-[#334155]">
            {/* Doctor Info */}
            <div className="flex items-center gap-3.5 p-3.5 bg-[#F8FAFC] rounded-2xl border border-gray-100">
              <img
                src={selectedAppointmentDetails.doctorImage}
                alt={selectedAppointmentDetails.doctorName}
                className="w-14 h-14 rounded-2xl object-cover border border-gray-100"
              />
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-[#1E293B]">{selectedAppointmentDetails.doctorName}</h4>
                <p className="text-xs text-[#4B6BFB] font-medium">{selectedAppointmentDetails.specialty}</p>
                <p className="text-[11px] text-[#64748B] truncate">{selectedAppointmentDetails.hospital}</p>
              </div>
            </div>

            {/* Timings */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-bold text-[#94A3B8]">Date & Slot</span>
                <span className="font-bold text-[#1E293B] text-xs mt-0.5 block">
                  {selectedAppointmentDetails.date} • {selectedAppointmentDetails.time}
                </span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-bold text-[#94A3B8]">Consultation Mode</span>
                <span className="font-bold text-[#1E293B] text-xs mt-0.5 block">
                  {selectedAppointmentDetails.consultationType}
                </span>
              </div>
            </div>

            {/* Patient Info */}
            <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-100 space-y-1.5">
              <span className="block text-[10px] uppercase font-bold text-[#94A3B8]">Patient Details</span>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Name:</span>
                <span className="font-semibold text-[#1E293B]">{selectedAppointmentDetails.patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Phone:</span>
                <span className="text-[#1E293B]">{selectedAppointmentDetails.patientPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Email:</span>
                <span className="text-[#1E293B]">{selectedAppointmentDetails.patientEmail}</span>
              </div>
            </div>

            {/* Notes */}
            {selectedAppointmentDetails.notes && (
              <div className="p-3 bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl">
                <span className="block text-[10px] uppercase font-bold text-[#7E22CE]">Reason for Visit</span>
                <p className="text-xs text-[#581C87] mt-0.5">{selectedAppointmentDetails.notes}</p>
              </div>
            )}

            {/* Fee summary */}
            <div className="p-3.5 bg-[#F0FDF4] border border-[#DCFCE7] rounded-2xl flex justify-between items-center">
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#15803D]">Total Consultation Fee</span>
                <span className="text-xs text-[#166534]">Includes all taxes and platform discounts</span>
              </div>
              <span className="text-lg font-black text-[#15803D]">₹{selectedAppointmentDetails.fee}</span>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <Button
                variant="primary"
                onClick={() => setSelectedAppointmentDetails(null)}
              >
                Close Summary
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
