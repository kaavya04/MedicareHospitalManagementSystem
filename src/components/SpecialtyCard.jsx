import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Stethoscope, 
  HeartPulse, 
  Sparkles, 
  Smile, 
  Baby, 
  Brain,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  Stethoscope,
  HeartPulse,
  Sparkles,
  Smile,
  Baby,
  Brain
};

export default function SpecialtyCard({ specialty }) {
  const navigate = useNavigate();
  const IconComponent = iconMap[specialty.icon] || Stethoscope;

  const handleClick = () => {
    navigate(`/doctors?specialty=${encodeURIComponent(specialty.name)}`);
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      className="group relative bg-white hover:bg-[#F9FAFF] border border-[#EEF2F6] hover:border-[#CBD5E1] p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#4B6BFB]/5 cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`w-14 h-14 rounded-2xl ${specialty.color} flex items-center justify-center border group-hover:scale-110 transition-transform duration-300`}>
            <IconComponent className="w-7 h-7" />
          </div>
          <span className="text-xs font-semibold text-[#8B98AD] bg-[#F1F5F9] px-2.5 py-1 rounded-full">
            {specialty.count}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#1E293B] group-hover:text-[#4B6BFB] transition-colors font-['Outfit']">
          {specialty.name}
        </h3>
        
        <p className="text-xs text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
          {specialty.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center text-xs font-semibold text-[#4B6BFB] group-hover:translate-x-1 transition-transform">
        <span>Explore Specialists</span>
        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
      </div>
    </div>
  );
}
