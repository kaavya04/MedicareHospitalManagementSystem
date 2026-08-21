import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed rounded-xl select-none focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const sizeStyles = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2.5 gap-2",
    lg: "text-base px-6 py-3.5 gap-2.5",
    icon: "p-2.5 rounded-xl"
  };

  const variantStyles = {
    primary: "bg-[#4B6BFB] text-white hover:bg-[#3858EA] shadow-sm hover:shadow active:scale-[0.98] focus:ring-[#4B6BFB]/40",
    secondary: "bg-[#EBF0FE] text-[#3858EA] hover:bg-[#DDE7FD] active:scale-[0.98] focus:ring-[#4B6BFB]/30",
    pastelPurple: "bg-[#EDE9FE] text-[#6D28D9] hover:bg-[#DDD6FE] active:scale-[0.98] focus:ring-[#6D28D9]/30",
    pastelMint: "bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0] active:scale-[0.98] focus:ring-[#15803D]/30",
    pastelPink: "bg-[#FCE7F3] text-[#BE185D] hover:bg-[#FBCFE8] active:scale-[0.98] focus:ring-[#BE185D]/30",
    pastelPeach: "bg-[#FFEDD5] text-[#C2410C] hover:bg-[#FED7AA] active:scale-[0.98] focus:ring-[#C2410C]/30",
    outline: "border border-[#E2E8F0] text-[#334155] bg-white hover:bg-[#F8FAFC] hover:border-[#CBD5E1] active:scale-[0.98] focus:ring-gray-300",
    danger: "bg-[#FEE2E2] text-[#DC2626] hover:bg-[#FECACA] active:scale-[0.98] focus:ring-red-300",
    ghost: "text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] focus:ring-gray-200",
    white: "bg-white text-[#1E293B] hover:bg-[#F8FAFC] shadow-sm hover:shadow active:scale-[0.98] focus:ring-white/40"
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  );
}
