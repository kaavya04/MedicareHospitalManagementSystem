import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Instagram
} from 'lucide-react';
import { SPECIALTIES } from '../data/doctors';

export default function Footer() {
  return (
    <footer className="bg-[#181E34] text-[#94A3B8] border-t border-[#232B47]">
      {/* Top Banner Feature Bar */}
      <div className="border-b border-[#232B47] bg-[#121729]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#232B47] text-[#60A5FA] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Verified Healthcare Professionals</h4>
                <p className="text-xs text-[#94A3B8] mt-0.5">100% certified credentials & verified hospital records</p>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#232B47] text-[#34D399] flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Instant Slot Confirmation</h4>
                <p className="text-xs text-[#94A3B8] mt-0.5">Zero wait time booking with real-time slot sync</p>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#232B47] text-[#C084FC] flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">24/7 Patient Concierge</h4>
                <p className="text-xs text-[#94A3B8] mt-0.5">Assistance with bookings, reschedules and queries</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#4B6BFB] to-[#7B96EC] flex items-center justify-center text-white shadow-md">
                <Heart className="w-5 h-5 fill-white stroke-none" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-['Outfit']">
                Medi<span className="text-[#60A5FA]">Care</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-sm">
              MediCare is a state-of-the-art healthcare appointment booking platform designed to connect patients seamlessly with top-rated medical specialists across all major clinical disciplines.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-xl bg-[#232B47] hover:bg-[#4B6BFB] hover:text-white flex items-center justify-center text-gray-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-[#232B47] hover:bg-[#4B6BFB] hover:text-white flex items-center justify-center text-gray-400 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-[#232B47] hover:bg-[#4B6BFB] hover:text-white flex items-center justify-center text-gray-400 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-[#232B47] hover:bg-[#4B6BFB] hover:text-white flex items-center justify-center text-gray-400 transition-colors" aria-label="Github">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider font-['Outfit']">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">Find Doctors</Link>
              </li>
              <li>
                <Link to="/appointments" className="hover:text-white transition-colors">My Appointments</Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition-colors">Patient Profile</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">Patient Sign In</Link>
              </li>
            </ul>
          </div>

          {/* Specialties */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider font-['Outfit']">
              Specialties
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SPECIALTIES.map((spec) => (
                <li key={spec.id}>
                  <Link 
                    to={`/doctors?specialty=${encodeURIComponent(spec.name)}`}
                    className="hover:text-white transition-colors"
                  >
                    {spec.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Support */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider font-['Outfit']">
              Contact & Help
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                <span>124 Healthcare Boulevard, Medical District, Bangalore 560001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#34D399] shrink-0" />
                <span>+91 (800) 456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F472B6] shrink-0" />
                <span>support@medicare-health.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & author info */}
        <div className="mt-12 pt-8 border-t border-[#232B47] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} MediCare Healthcare. All rights reserved. Created for demonstration purposes.</p>
          <div className="flex items-center gap-6">
            <span>Author: <strong className="text-white font-medium">Kaavya Dharsini</strong></span>
            <span className="text-gray-600">|</span>
            <span className="text-emerald-400">100% Pure JavaScript (JSX)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
