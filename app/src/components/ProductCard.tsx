import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  tag: string;
  tagColor: 'blue' | 'green' | 'purple';
  headline: string;
  body: string;
  linkText: string;
  delay?: number;
}

export function ProductCard({ 
  tag, 
  tagColor, 
  headline, 
  body, 
  linkText,
  delay = 0 
}: ProductCardProps) {
  const colorVariants = {
    blue: {
      border: 'border-l-accent-blue',
      tag: 'bg-accent-blue/15 text-accent-blue',
      icon: 'text-accent-blue',
    },
    green: {
      border: 'border-l-accent-green',
      tag: 'bg-accent-green/15 text-accent-green',
      icon: 'text-accent-green',
    },
    purple: {
      border: 'border-l-accent-purple',
      tag: 'bg-accent-purple/15 text-accent-purple',
      icon: 'text-accent-purple',
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={cn(
        'bg-[#1E1E1E] rounded-xl p-8 border border-[#27272A] border-l-4 shadow-card',
        'hover:shadow-card-hover hover:border-[#3F3F46] transition-all duration-250',
        colorVariants[tagColor].border
      )}
    >
      {/* Tag */}
      <span className={cn(
        'inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4',
        colorVariants[tagColor].tag
      )}>
        {tag}
      </span>

      {/* Headline */}
      <h3 className="text-xl font-semibold text-white mb-3">
        {headline}
      </h3>

      {/* Body */}
      <p className="text-[#A1A1AA] text-base leading-relaxed mb-6">
        {body}
      </p>

      {/* Link */}
      <a 
        href="#" 
        className={cn(
          'inline-flex items-center gap-2 text-sm font-medium transition-colors',
          colorVariants[tagColor].icon,
          'hover:opacity-80'
        )}
      >
        {linkText}
        <ArrowRight className="w-4 h-4" />
      </a>
    </motion.div>
  );
}
