import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { MagneticButton } from '@/components/MagneticButton';

interface VisionProps {
  onGetAccess: () => void;
  onForInvestors: () => void;
}

export function Vision({ onGetAccess, onForInvestors }: VisionProps) {
  return (
    <section id="vision" className="py-24 md:py-40 bg-black relative overflow-hidden">
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] to-black" />

      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Tag */}
        <ScrollReveal>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-[#71717A] mb-6">
            THE VISION
          </span>
        </ScrollReveal>

        {/* Headline */}
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            The infrastructure for India's next 10 million retailers.
          </h2>
        </ScrollReveal>

        {/* Body Paragraphs */}
        <ScrollReveal delay={0.2}>
          <p className="text-lg md:text-xl text-[#A1A1AA] leading-relaxed mb-6 max-w-3xl mx-auto">
            India has 14 million kirana stores. Most of them have never had access to 
            real-time demand data, fair credit, or a way to monetise their shelf beyond 
            the products on it.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-lg md:text-xl text-[#A1A1AA] leading-relaxed mb-12 max-w-3xl mx-auto">
            WOGOM is building the layer that connects them — to brands, to capital, and 
            to each other. One transaction at a time.
          </p>
        </ScrollReveal>

        {/* Closing Line */}
        <ScrollReveal delay={0.4}>
          <motion.div
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-12"
          >
            <p className="text-3xl md:text-4xl font-bold text-white tracking-wide">
              <span className="text-accent-blue">•</span>{' '}
              Clarity. Credit. Growth.{' '}
              <span className="text-accent-blue">•</span>
            </p>
          </motion.div>
        </ScrollReveal>

        {/* CTAs */}
        <ScrollReveal delay={0.5}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton variant="dark" onClick={onGetAccess}>
              Get Early Access
            </MagneticButton>
            <MagneticButton variant="ghost-dark" onClick={onForInvestors}>
              For Investors →
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
