import { motion } from 'framer-motion';

interface StepCardProps {
  stepNumber: string;
  headline: string;
  body: string;
  imageSrc: string;
  rotation?: number;
  delay?: number;
}

export function StepCard({ 
  stepNumber, 
  headline, 
  body, 
  imageSrc,
  rotation = 0,
  delay = 0 
}: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className="relative"
    >
      {/* Step number */}
      <div className="relative mb-6">
        <span className="text-6xl md:text-7xl font-bold text-[#27272A]/50">
          {stepNumber}
        </span>
        <span className="absolute top-1/2 left-2 -translate-y-1/2 text-2xl font-bold text-accent-blue">
          {stepNumber}
        </span>
      </div>

      {/* Content */}
      <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">
        {headline}
      </h3>
      <p className="text-[#A1A1AA] text-base leading-relaxed mb-6">
        {body}
      </p>

      {/* Screenshot */}
      <motion.div
        className="relative overflow-hidden rounded-xl border border-[#27272A] shadow-card"
        style={{ rotate: rotation }}
        whileHover={{ rotate: 0, transition: { duration: 0.3 } }}
      >
        <img 
          src={imageSrc} 
          alt={headline}
          className="w-full h-auto"
        />
      </motion.div>
    </motion.div>
  );
}
