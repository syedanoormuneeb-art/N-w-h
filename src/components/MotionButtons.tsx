import React from 'react';
import { motion } from 'motion/react';

interface ButtonMotionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'beige';
  size?: 'sm' | 'md' | 'lg';
  tiltOnHover?: boolean;
  className?: string;
}

export const MotionButton: React.FC<ButtonMotionProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  tiltOnHover = false,
  className = '',
  type = 'button',
  ...rest
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-sm',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#B88C9A] text-[#211F24] font-semibold hover:bg-[#C69BA9] shadow-sm shadow-black/20 btn-sheen',
    beige:
      'bg-[#D9C9B8] text-[#211F24] font-semibold hover:bg-[#E5D7C8] shadow-sm shadow-black/20 btn-sheen',
    secondary:
      'bg-[#302B32] text-[#F1EAE4] border border-[#F1EAE4]/15 hover:border-[#B88C9A]/60 hover:bg-[#3A343C] font-medium',
    ghost:
      'bg-transparent text-[#F1EAE4] border border-[#F1EAE4]/12 hover:border-[#D9C9B8]/50 hover:text-[#D9C9B8] font-medium',
  }[variant];

  return (
    <motion.button
      type={type}
      whileHover={{
        scale: 1.03,
        y: -2,
        rotate: tiltOnHover ? 2 : 0,
      }}
      whileTap={{
        scale: 0.95,
        y: 0,
        rotate: tiltOnHover ? -2 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 22,
        mass: 0.6,
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88C9A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#211F24] disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  );
};

interface AnchorMotionProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'beige' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  tiltOnHover?: boolean;
  className?: string;
}

export const MotionAnchor: React.FC<AnchorMotionProps> = ({
  children,
  variant = 'secondary',
  size = 'md',
  tiltOnHover = false,
  className = '',
  ...rest
}) => {
  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#B88C9A] text-[#211F24] font-semibold hover:bg-[#C69BA9] shadow-sm shadow-black/20 btn-sheen',
    beige:
      'bg-[#D9C9B8] text-[#211F24] font-semibold hover:bg-[#E5D7C8] shadow-sm shadow-black/20 btn-sheen',
    secondary:
      'bg-[#302B32] text-[#F1EAE4] border border-[#F1EAE4]/15 hover:border-[#B88C9A]/60 hover:bg-[#3A343C] font-medium',
    whatsapp:
      'bg-[#302B32] text-[#D9C9B8] border border-[#D9C9B8]/30 hover:border-[#B88C9A] hover:text-[#F1EAE4] hover:bg-[#3A343C] font-medium',
  }[variant];

  return (
    <motion.a
      whileHover={{
        scale: 1.035,
        y: -2,
        rotate: tiltOnHover ? 2.5 : 0,
      }}
      whileTap={{
        scale: 0.94,
        rotate: tiltOnHover ? -2.5 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 430,
        damping: 20,
        mass: 0.6,
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88C9A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#211F24] ${sizeClasses} ${variantClasses} ${className}`}
      {...(rest as any)}
    >
      {children}
    </motion.a>
  );
};
