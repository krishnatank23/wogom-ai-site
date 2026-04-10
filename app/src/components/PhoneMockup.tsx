import { motion } from 'framer-motion';

interface PhoneMockupProps {
  imageSrc: string;
  alt: string;
  className?: string;
  rotation?: number;
}

export function PhoneMockup({ 
  imageSrc, 
  alt, 
  className = '',
  rotation = -8 
}: PhoneMockupProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ rotate: rotation }}
      animate={{ y: [-10, 10, -10] }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        ease: 'easeInOut' 
      }}
    >
      {/* Glow effect behind phone */}
      <div className="absolute inset-0 bg-accent-blue/20 blur-[80px] rounded-full scale-75" />
      
      {/* Phone frame */}
      <div className="relative bg-[#1E1E1E] rounded-[32px] p-2 shadow-phone border border-[#27272A]">
        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-[#27272A] rounded-full z-10" />
        
        {/* Screen */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#0A0A0A]">
          <img 
            src={imageSrc} 
            alt={alt}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </motion.div>
  );
}
