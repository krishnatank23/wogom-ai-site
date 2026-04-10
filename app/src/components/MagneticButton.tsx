import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'dark' | 'ghost-dark';
  onClick?: () => void;
}

export function MagneticButton({ 
  children, 
  className = '', 
  variant = 'primary',
  onClick 
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    const maxDistance = 8;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    const factor = Math.min(distance, 100) / 100;
    
    setPosition({
      x: (distanceX / distance) * maxDistance * factor || 0,
      y: (distanceY / distance) * maxDistance * factor || 0,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variants = {
    primary: 'bg-accent-blue text-white hover:bg-blue-600',
    secondary: 'bg-transparent border-[1.5px] border-accent-blue text-accent-blue hover:bg-accent-blue/10',
    dark: 'bg-white text-[#0A0A0A] hover:bg-gray-100',
    'ghost-dark': 'bg-transparent border-[1.5px] border-white text-white hover:bg-white/10',
  };

  return (
    <motion.button
      ref={ref}
      className={cn(
        'px-7 py-3.5 rounded-lg font-semibold text-[15px] transition-colors duration-200',
        variants[variant],
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
    >
      {children}
    </motion.button>
  );
}
