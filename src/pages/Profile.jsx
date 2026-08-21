import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Heart, 
  ShieldCheck, 
  Edit3, 
  Save, 
  X, 
  CheckCircle2, 
  AlertCircle,
  FileCheck,
  Award
} from 'lucide-react';
import Button from '../components/Button';
import { 
  getStoredUserProfile, 
  saveUserProfile, 
  INITIAL_USER_PROFILE 
} from '../data/appointments';

export default function Profile() {
  const [profile, setProfile] = useState(getStoredUserProfile());
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleEditClick = () => {
    setFormData(profile);
    setIsEditing(true);
    setSaveSuccess(false);
  };

  const handleCancelClick = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    saveUserProfile(formData);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#EBF0FE] via-[#F4EFFE] to-[#FFF6EB] rounded-3xl p-6 sm:p-10 border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-[#4B6BFB] to-[#7B96EC] text-white flex items-center justify-center font-black text-2xl sm:text-3xl shadow-xl shadow-[#4B6BFB]/20 shrink-0">
            {profile.name ? profile.name.charAt(0) : 'P'}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-[#4B6BFB] text-[11px] font-bold shadow-2xs mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified Patient Account</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1E293B] font-['Outfit']">
              {profile.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              {profile.email} • {profile.location}
            </p>
          </div>
        </div>

        {!isEditing ? (
          <Button
            variant="primary"
            onClick={handleEditClick}
            icon={Edit3}
          >
            Edit Profile
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handleCancelClick}
              icon={X}
            >
              Cancel
            </Button>
            <Button
              variant="pastelMint"
              onClick={handleSave}
              icon={Save}
              className="font-bold"
            >
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Success notification banner */}
      {saveSuccess && (
        <div className="p-4 bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0] rounded-2xl flex items-center gap-3 text-xs font-semibold animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Patient profile updated and saved to persistent browser storage!</span>
        </div>
      )}

      {/* Main Profile Details Form / Display */}
      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Personal & Contact Information */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
              <div className="p-2 bg-[#EBF0FE] text-[#3858EA] rounded-xl">
                <User className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base text-[#1E293B] font-['Outfit']">
                Personal & Contact Details
              </h3>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                    required
                  />
                ) : (
                  <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                    {profile.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                    required
                  />
                ) : (
                  <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                    {profile.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                    required
                  />
                ) : (
                  <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                    {profile.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Residential Location
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                    required
                  />
                ) : (
                  <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                    {profile.location}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: Demographic & Emergency Information */}
          <div className="bg-white rounded-3xl border border-[#EEF2F6] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
              <div className="p-2 bg-[#F4EFFE] text-[#7645D9] rounded-xl">
                <Heart className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base text-[#1E293B] font-['Outfit']">
                Demographics & Insurance
              </h3>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                    Date of Birth
                  </label>
                  {isEditing ? (
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={(e) => handleChange('dob', e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                    />
                  ) : (
                    <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                      {profile.dob}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                    Gender
                  </label>
                  {isEditing ? (
                    <select
                      value={formData.gender}
                      onChange={(e) => handleChange('gender', e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Non-Binary">Non-Binary</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  ) : (
                    <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                      {profile.gender}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Blood Group
                </label>
                {isEditing ? (
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => handleChange('bloodGroup', e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                  >
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                ) : (
                  <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                    {profile.bloodGroup || 'O+'}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Insurance Provider
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.insuranceProvider}
                    onChange={(e) => handleChange('insuranceProvider', e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                  />
                ) : (
                  <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                    {profile.insuranceProvider}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Policy Number
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.policyNumber}
                    onChange={(e) => handleChange('policyNumber', e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2.5 text-xs text-[#1E293B] font-semibold focus:outline-none focus:ring-2 focus:ring-[#4B6BFB]/20"
                  />
                ) : (
                  <p className="p-2.5 bg-[#F8FAFC] rounded-xl font-semibold text-[#1E293B]">
                    {profile.policyNumber}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <Button variant="outline" onClick={handleCancelClick}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" icon={Save}>
              Save Profile Changes
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
