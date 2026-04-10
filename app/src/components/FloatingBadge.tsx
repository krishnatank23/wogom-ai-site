import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FloatingBadgeProps {
  children: ReactNode;
  variant?: 'green' | 'amber' | 'blue';
  delay?: number;
  className?: string;
}

export function FloatingBadge({ 
  children, 
  variant = 'blue',
  delay = 0,
  className = ''
}: FloatingBadgeProps) {
  const variants = {
    green: 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/30',
    amber: 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/30',
    blue: 'bg-[#3B82F6]/15 text-[#3B82F6] border-[#3B82F6]/30',
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        delay: 0.8 + delay,
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1]
      }}
      className={cn(
        'px-4 py-2 rounded-full border backdrop-blur-sm text-sm font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
