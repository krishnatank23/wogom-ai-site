import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PillarCardProps {
  number: string;
  headline: string;
  product: string;
  body: string;
  color: 'blue' | 'green' | 'purple';
  delay?: number;
}

export function PillarCard({ 
  number, 
  headline, 
  product, 
  body, 
  color,
  delay = 0 
}: PillarCardProps) {
  const colorVariants = {
    blue: 'group-hover:border-t-accent-blue',
    green: 'group-hover:border-t-accent-green',
    purple: 'group-hover:border-t-accent-purple',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'group relative bg-[#1E1E1E] rounded-xl p-8 md:p-10',
        'border-t-[3px] border-transparent transition-all duration-200',
        colorVariants[color]
      )}
    >
      {/* Background number */}
      <span className="absolute top-4 right-4 text-7xl md:text-8xl font-bold text-[#27272A]/30 select-none">
        {number}
      </span>

      {/* Content */}
      <div className="relative z-10">
        {/* Superscript number */}
        <span className="text-sm font-medium text-[#71717A] mb-2 block">
          {number}
        </span>

        {/* Headline */}
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
          {headline}
        </h3>

        {/* Product tag */}
        <span className="inline-block text-xs text-[#71717A] mb-4">
          via {product}
        </span>

        {/* Body */}
        <p className="text-[#A1A1AA] text-base leading-relaxed">
          {body}
        </p>
      </div>
    </motion.div>
  );
}
