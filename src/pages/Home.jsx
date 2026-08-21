import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  Heart, 
  Activity, 
  UserCheck, 
  Award, 
  Sparkles,
  Quote
} from 'lucide-react';
import Hero from '../components/Hero';
import SpecialtyCard from '../components/SpecialtyCard';
import DoctorCard from '../components/DoctorCard';
import Button from '../components/Button';
import { DOCTORS, SPECIALTIES } from '../data/doctors';

export default function Home() {
  const navigate = useNavigate();

  // Featured 4 recommended doctors
  const featuredDoctors = DOCTORS.filter(d => d.isRecommended).slice(0, 4);

  const steps = [
    {
      number: "01",
      title: "Search for a Doctor",
      desc: "Browse certified specialists by name, symptom, clinical specialty, or location across India.",
      color: "bg-[#EBF0FE] text-[#3858EA] border-[#D0DEF9]"
    },
    {
      number: "02",
      title: "Choose a Convenient Time",
      desc: "Select from morning, afternoon, or evening slots matching your personal daily calendar.",
      color: "bg-[#FDF2F4] text-[#D84C62] border-[#FBD8DC]"
    },
    {
      number: "03",
      title: "Book Your Appointment",
      desc: "Confirm In-Person clinic visit or high-definition Video Consultation in a single seamless click.",
      color: "bg-[#EEFAF5] text-[#248A63] border-[#D2F2E4]"
    },
    {
      number: "04",
      title: "Meet Your Doctor",
      desc: "Receive prompt consultation reminders, digital prescriptions, and compassionate care.",
      color: "bg-[#F4EFFE] text-[#7645D9] border-[#E4D5FC]"
    }
  ];

  const whyChooseFeatures = [
    {
      icon: ShieldCheck,
      title: "Verified Doctors",
      desc: "Every physician undergoes strict verification of medical board licenses and clinic credentials.",
      bg: "bg-[#EBF2FE]",
      color: "text-[#3B66D6]"
    },
    {
      icon: Calendar,
      title: "Easy Booking",
      desc: "Zero paperwork with real-time slot synchronization and automated calendar invitations.",
      bg: "bg-[#EEFAF5]",
      color: "text-[#248A63]"
    },
    {
      icon: Clock,
      title: "Flexible Time Slots",
      desc: "Morning, afternoon, and post-work evening slots that fit seamlessly into busy lifestyles.",
      bg: "bg-[#FFF6EB]",
      color: "text-[#C96B1E]"
    },
    {
      icon: UserCheck,
      title: "Secure Experience",
      desc: "Confidential appointment logs and encrypted communication for peace of mind.",
      bg: "bg-[#F4EFFE]",
      color: "text-[#7645D9]"
    },
    {
      icon: Activity,
      title: "Multiple Specialties",
      desc: "Over 15 clinical departments covering Cardiology, Dermatology, Pediatrics, Dental & more.",
      bg: "bg-[#FDF0F0]",
      color: "text-[#D84C62]"
    },
    {
      icon: Award,
      title: "Easy Appointment Management",
      desc: "Reschedule, cancel, or re-book follow-ups effortlessly from your unified patient dashboard.",
      bg: "bg-[#FBF0F8]",
      color: "text-[#B83E8C]"
    }
  ];

  const testimonials = [
    {
      quote: "Booking my appointment was incredibly simple and convenient. I scheduled a consultation with Dr. Ananya Sharma in less than 2 minutes and received instant confirmation.",
      author: "Pooja Verma",
      role: "Verified Patient • Cardiology Consultation",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    },
    {
      quote: "The video consultation feature is a lifesaver. Dr. Rahul Menon provided great insights for my persistent migraines. The platform's pastel design is so soothing and intuitive.",
      author: "Siddharth Nair",
      role: "Verified Patient • Neurology Follow-up",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      quote: "Managing family appointments used to be hectic. With MediCare, I can track upcoming pediatric visits for my kids and dermatology checkups in one clean dashboard.",
      author: "Rituja Sen",
      role: "Verified Patient • Pediatrics & Dermatology",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Healthcare Specialties Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] text-[#6D28D9] text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Specialized Departments</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B] font-['Outfit']">
              Healthcare Specialties
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5 max-w-lg">
              Explore premier doctors across key clinical departments, offering personalized diagnostic and preventive healthcare.
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => navigate('/doctors')}
            icon={ArrowRight}
            iconPosition="right"
          >
            View All Specialties
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTIES.map((spec) => (
            <SpecialtyCard key={spec.id} specialty={spec} />
          ))}
        </div>
      </section>

      {/* 3. Featured Doctors Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF0FE] text-[#3858EA] text-xs font-semibold mb-2">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Top Rated Physicians</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B] font-['Outfit']">
              Featured Doctors
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5 max-w-lg">
              Book consultations with our most experienced, patient-recommended healthcare specialists.
            </p>
          </div>

          <Button
            variant="primary"
            onClick={() => navigate('/doctors')}
            icon={ArrowRight}
            iconPosition="right"
          >
            Explore All Doctors
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section className="bg-gradient-to-b from-[#F4F7FE] via-[#F8F9FE] to-white py-16 sm:py-20 border-y border-[#EEF2F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-semibold mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Fast & Streamlined</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B] font-['Outfit']">
              How It Works
            </h2>
            <p className="text-sm text-[#64748B] mt-2">
              Four simple steps to connect with qualified medical practitioners and book your next appointment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div 
                key={step.number}
                className="bg-white rounded-3xl p-6 border border-[#EEF2F6] shadow-sm hover:shadow-md transition-all hover:-translate-y-1 relative flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl ${step.color} border flex items-center justify-center font-black text-base font-['Outfit'] mb-5 shadow-xs`}>
                    {step.number}
                  </div>
                  <h3 className="text-lg font-bold text-[#1E293B] font-['Outfit']">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-gray-100 flex items-center gap-1 text-[11px] font-semibold text-[#4B6BFB]">
                  <span>Step {step.number}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose MediCare */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] text-[#6D28D9] text-xs font-semibold mb-2">
            <Heart className="w-3.5 h-3.5" />
            <span>Dedicated Care Standards</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B] font-['Outfit']">
            Why Choose MediCare
          </h2>
          <p className="text-sm text-[#64748B] mt-2">
            Built with patient comfort, transparency, and clinical excellence at its foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <div 
                key={feat.title}
                className="bg-white rounded-3xl p-6 border border-[#EEF2F6] hover:border-[#CBD5E1] shadow-sm hover:shadow-md transition-all flex items-start gap-4"
              >
                <div className={`w-12 h-12 rounded-2xl ${feat.bg} ${feat.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1E293B] font-['Outfit']">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="bg-[#FAFBFD] py-16 sm:py-20 border-y border-[#EEF2F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-semibold mb-2">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Real Patient Experiences</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B] font-['Outfit']">
              What Our Patients Say
            </h2>
            <p className="text-sm text-[#64748B] mt-2">
              Trusted by thousands of families across the nation for seamless medical bookings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-6 border border-[#EEF2F6] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#F59E0B] mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#E2E8F0] mb-2" />
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-100">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover border border-gray-100"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#1E293B]">{t.author}</h4>
                    <p className="text-[11px] text-[#94A3B8]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action (CTA) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#4B6BFB] to-[#7C3AED] text-white p-8 sm:p-14 shadow-xl">
          {/* Subtle Background Glows */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-200" />
              <span>Prioritize Your Health Today</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-['Outfit'] leading-tight">
              Take the First Step Toward Better Healthcare
            </h2>

            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Book certified specialists in your city in less than a minute. Choose between in-person clinic appointments or instant video consultations.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="white"
                size="lg"
                onClick={() => navigate('/doctors')}
                icon={ArrowRight}
                iconPosition="right"
                className="font-bold text-[#3858EA]"
              >
                Find a Doctor
              </Button>
              <Button
                variant="pastelPurple"
                size="lg"
                onClick={() => navigate('/appointments')}
                className="bg-white/15 text-white hover:bg-white/25 border border-white/20"
              >
                View My Appointments
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
