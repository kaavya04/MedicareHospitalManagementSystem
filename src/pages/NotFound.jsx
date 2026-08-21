import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Home, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center space-y-6 max-w-md bg-white p-8 sm:p-12 rounded-3xl border border-[#EEF2F6] shadow-xl">
        <div className="w-20 h-20 rounded-3xl bg-[#F4EFFE] text-[#7645D9] flex items-center justify-center mx-auto shadow-sm">
          <Stethoscope className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-4xl sm:text-5xl font-black text-[#4B6BFB] font-['Outfit']">
            404
          </span>
          <h1 className="text-2xl font-bold text-[#1E293B] font-['Outfit']">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
            The page you're looking for doesn't exist or has been moved to a new medical directory.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            icon={ArrowLeft}
          >
            Go Back
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate('/')}
            icon={Home}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
