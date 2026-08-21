export const INITIAL_APPOINTMENTS = [
  {
    id: "MC-8921",
    doctorId: "doc-1",
    doctorName: "Dr. Ananya Sharma",
    specialty: "Cardiologist",
    doctorImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800",
    date: "2026-08-25",
    time: "10:30 AM",
    consultationType: "Video Consultation",
    status: "Upcoming",
    fee: 800,
    patientName: "Kaavya Dharsini",
    patientPhone: "+91 98765 43210",
    patientEmail: "kaavya.dharsini@example.com",
    notes: "Follow-up consultation for lipid profile & ECG review.",
    hospital: "MediCare Heart & Vascular Institute, Central City",
    createdAt: "2026-08-20T10:15:00Z"
  },
  {
    id: "MC-7452",
    doctorId: "doc-3",
    doctorName: "Dr. Meera Iyer",
    specialty: "Dermatologist",
    doctorImage: "https://images.unsplash.com/photo-1594824813681-309489ca7dd2?auto=format&fit=crop&q=80&w=800",
    date: "2026-08-28",
    time: "03:00 PM",
    consultationType: "In-person",
    status: "Upcoming",
    fee: 650,
    patientName: "Kaavya Dharsini",
    patientPhone: "+91 98765 43210",
    patientEmail: "kaavya.dharsini@example.com",
    notes: "Skin allergy check & laser consultation.",
    hospital: "MediCare Glow Skin & Laser Center",
    createdAt: "2026-08-19T14:30:00Z"
  },
  {
    id: "MC-6129",
    doctorId: "doc-2",
    doctorName: "Dr. Arjun Kumar",
    specialty: "General Physician",
    doctorImage: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
    date: "2026-08-10",
    time: "11:00 AM",
    consultationType: "In-person",
    status: "Completed",
    fee: 500,
    patientName: "Kaavya Dharsini",
    patientPhone: "+91 98765 43210",
    patientEmail: "kaavya.dharsini@example.com",
    notes: "Annual general health wellness checkup.",
    hospital: "MediCare Wellness & Family Clinic",
    createdAt: "2026-08-05T09:00:00Z"
  },
  {
    id: "MC-5044",
    doctorId: "doc-6",
    doctorName: "Dr. Vikramaditya Rathore",
    specialty: "Dentist",
    doctorImage: "https://images.unsplash.com/photo-1629902046580-2b47f47f5471?auto=format&fit=crop&q=80&w=800",
    date: "2026-07-28",
    time: "02:00 PM",
    consultationType: "In-person",
    status: "Cancelled",
    fee: 450,
    patientName: "Kaavya Dharsini",
    patientPhone: "+91 98765 43210",
    patientEmail: "kaavya.dharsini@example.com",
    notes: "Routine dental scaling.",
    hospital: "MediCare Modern Smile Studio",
    cancellationReason: "Rescheduled due to travel conflict.",
    createdAt: "2026-07-20T11:20:00Z"
  }
];

export const STORAGE_KEYS = {
  APPOINTMENTS: "medicare_appointments_v1",
  USER_PROFILE: "medicare_patient_profile_v1",
  AUTH_USER: "medicare_auth_user_v1"
};

export const getStoredAppointments = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(INITIAL_APPOINTMENTS));
      return INITIAL_APPOINTMENTS;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error("Failed to load appointments from localStorage:", err);
    return INITIAL_APPOINTMENTS;
  }
};

export const saveAppointments = (appointments) => {
  try {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
  } catch (err) {
    console.error("Failed to save appointments to localStorage:", err);
  }
};

export const INITIAL_USER_PROFILE = {
  name: "Kaavya Dharsini",
  email: "kaavya.dharsini@example.com",
  phone: "+91 98765 43210",
  dob: "1998-05-14",
  gender: "Female",
  bloodGroup: "O+",
  location: "Bangalore, Karnataka",
  emergencyContact: "+91 98111 22334",
  insuranceProvider: "MediShield Platinum Plus",
  policyNumber: "MS-992384-PL"
};

export const getStoredUserProfile = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(INITIAL_USER_PROFILE));
      return INITIAL_USER_PROFILE;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error("Failed to load user profile:", err);
    return INITIAL_USER_PROFILE;
  }
};

export const saveUserProfile = (profile) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (err) {
    console.error("Failed to save user profile:", err);
  }
};

export const getStoredAuthUser = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    if (data) {
      return JSON.parse(data);
    }
    return {
      isLoggedIn: true,
      name: "Kaavya Dharsini",
      email: "kaavya.dharsini@example.com"
    };
  } catch {
    return {
      isLoggedIn: true,
      name: "Kaavya Dharsini",
      email: "kaavya.dharsini@example.com"
    };
  }
};

export const saveAuthUser = (user) => {
  try {
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
  } catch (err) {
    console.error("Failed to save auth state:", err);
  }
};
