import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Menu, 
  X, 
  Calendar, 
  User, 
  Stethoscope, 
  Home as HomeIcon, 
  LogIn, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import Button from './Button';
import { getStoredAuthUser, saveAuthUser, getStoredAppointments } from '../data/appointments';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const authUser = getStoredAuthUser();
  const appointments = getStoredAppointments();
  const upcomingCount = appointments.filter(a => a.status === 'Upcoming').length;

  const navLinks = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Doctors', path: '/doctors', icon: Stethoscope },
    { name: 'Appointments', path: '/appointments', icon: Calendar, badge: upcomingCount > 0 ? upcomingCount : null },
    { name: 'About', path: '/#about', icon: Heart }
  ];

  const handleLogout = () => {
    saveAuthUser({ isLoggedIn: false, name: '', email: '' });
    navigate('/login');
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    if (path.startsWith('/#')) return false;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#EEF2F6] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center gap-3 group focus:outline-none"
              id="navbar-logo"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#4B6BFB] to-[#7B96EC] flex items-center justify-center text-white shadow-md shadow-[#4B6BFB]/20 group-hover:scale-105 transition-transform duration-200">
                <Heart className="w-6 h-6 fill-white stroke-none" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-[#1E293B] font-['Outfit']">
                  Medi<span className="text-[#4B6BFB]">Care</span>
                </span>
                <span className="text-[10px] font-semibold text-[#8B98AD] uppercase tracking-widest -mt-1">
                  Healthcare Platform
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 bg-[#F5F7FC] p-1.5 rounded-2xl border border-[#E9EFFD]">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'bg-white text-[#4B6BFB] shadow-xs font-semibold'
                        : 'text-[#5A6A85] hover:text-[#1E293B] hover:bg-white/50'
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.badge && (
                      <span className="px-1.5 py-0.2 text-[10px] font-bold bg-[#EBF0FE] text-[#3858EA] rounded-full border border-[#D0DEF9]">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Controls */}
            <div className="hidden lg:flex items-center gap-3">
              {authUser?.isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <Link
                    to="/profile"
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-sm font-medium transition-all ${
                      location.pathname === '/profile'
                        ? 'bg-[#F0F4FE] border-[#C7D7FE] text-[#3858EA]'
                        : 'bg-white border-[#E2E8F0] text-[#334155] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full bg-[#E0E7FF] text-[#4338CA] flex items-center justify-center text-xs font-bold">
                      {authUser.name ? authUser.name.charAt(0) : 'U'}
                    </div>
                    <span className="max-w-[100px] truncate">{authUser.name || 'Profile'}</span>
                  </Link>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate('/doctors')}
                  >
                    Book Now
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/login')}
                    icon={LogIn}
                  >
                    Login
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate('/doctors')}
                  >
                    Book Appointment
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-[#475569] hover:text-[#1E293B] hover:bg-gray-100 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#EEF2F6] bg-white px-4 pt-3 pb-6 space-y-3 animate-fadeIn shadow-xl">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                      active
                        ? 'bg-[#F0F4FE] text-[#3858EA] font-semibold'
                        : 'text-[#475569] hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{link.name}</span>
                    </div>
                    {link.badge && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-[#EBF0FE] text-[#3858EA] rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-gray-100 space-y-2">
              {authUser?.isLoggedIn ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 text-sm font-medium text-[#1E293B]"
                  >
                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-[#4B6BFB]" />
                      <span>{authUser.name || 'Patient Profile'}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </Link>
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/doctors');
                    }}
                  >
                    Find & Book Doctor
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full text-red-600 hover:bg-red-50"
                    icon={LogOut}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                  >
                    Log Out
                  </Button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/login');
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/doctors');
                    }}
                  >
                    Book Now
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
