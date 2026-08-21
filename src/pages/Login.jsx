import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Heart, 
  Mail, 
  Lock, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Button from '../components/Button';
import { saveAuthUser } from '../data/appointments';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please provide a valid email address (e.g. name@domain.com).';
    }

    if (!password) {
      errs.password = 'Password is required.';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setTimeout(() => {
      // Extract a mock display name from email or use default
      const inferredName = email.split('@')[0].replace(/[._]/g, ' ');
      const formattedName = inferredName.charAt(0).toUpperCase() + inferredName.slice(1);

      saveAuthUser({
        isLoggedIn: true,
        email: email.trim(),
        name: formattedName || 'Kaavya Dharsini'
      });

      setIsLoading(false);
      navigate('/profile');
    }, 600);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      saveAuthUser({
        isLoggedIn: true,
        email: 'kaavya.dharsini@gmail.com',
        name: 'Kaavya Dharsini'
      });
      setIsLoading(false);
      navigate('/profile');
    }, 500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="w-full max-w-md space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-[#EEF2F6] shadow-xl relative overflow-hidden">
        {/* Pastel top decoration */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#4B6BFB] via-[#8B5CF6] to-[#EC4899]" />

        {/* Logo & Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#4B6BFB] to-[#7B96EC] text-white flex items-center justify-center mx-auto shadow-md shadow-[#4B6BFB]/20">
            <Heart className="w-6 h-6 fill-white stroke-none" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#1E293B] font-['Outfit']">
            Welcome to MediCare
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Sign in to access your appointments & health profile
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4 pt-2">
          {/* Email Field */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
              Email Address
            </label>
            <div className={`flex items-center bg-[#F8FAFC] border rounded-xl px-3 py-2.5 transition-all ${
              errors.email ? 'border-red-400 ring-2 ring-red-100' : 'border-[#CBD5E1] focus-within:ring-2 focus-within:ring-[#4B6BFB]/20 focus-within:border-[#4B6BFB]'
            }`}>
              <Mail className="w-4 h-4 text-[#94A3B8] mr-2 shrink-0" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                }}
                placeholder="name@example.com"
                className="w-full bg-transparent text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:outline-none"
              />
            </div>
            {errors.email && (
              <p className="text-[11px] text-red-600 flex items-center gap-1 mt-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Password
              </label>
              <a href="#" onClick={(e) => { e.preventDefault(); alert("Demo mode: You can enter any 6+ char password or use 'Continue with Google'"); }} className="text-[11px] text-[#4B6BFB] hover:underline font-medium">
                Forgot password?
              </a>
            </div>
            <div className={`flex items-center bg-[#F8FAFC] border rounded-xl px-3 py-2.5 transition-all ${
              errors.password ? 'border-red-400 ring-2 ring-red-100' : 'border-[#CBD5E1] focus-within:ring-2 focus-within:ring-[#4B6BFB]/20 focus-within:border-[#4B6BFB]'
            }`}>
              <Lock className="w-4 h-4 text-[#94A3B8] mr-2 shrink-0" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                }}
                placeholder="••••••••"
                className="w-full bg-transparent text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:outline-none"
              />
            </div>
            {errors.password && (
              <p className="text-[11px] text-red-600 flex items-center gap-1 mt-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          {/* Login Button */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full shadow-md"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In to Account"}
            </Button>
          </div>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-4">
          <div className="border-t border-gray-200 w-full" />
          <span className="bg-white px-3 text-[11px] uppercase font-bold text-[#94A3B8] absolute">
            Or
          </span>
        </div>

        {/* Continue with Google */}
        <div>
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white hover:bg-gray-50 text-[#334155] border border-[#CBD5E1] rounded-2xl text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-[0.98]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>

        {/* Demo Mode Notice */}
        <div className="p-3 bg-[#F0F4FE] rounded-2xl border border-[#D8E3FD] text-[11px] text-[#3B66D6] flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0 text-[#4B6BFB]" />
          <span>Demo frontend mode active. Any standard credentials will log in.</span>
        </div>
      </div>
    </div>
  );
}
