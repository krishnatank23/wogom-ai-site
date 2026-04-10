import { motion } from 'framer-motion';
import { PhoneMockup } from '@/components/PhoneMockup';
import { FloatingBadge } from '@/components/FloatingBadge';
import { MagneticButton } from '@/components/MagneticButton';

interface HeroProps {
  onGetAccess: () => void;
  onSeeHowItWorks: () => void;
}

export function Hero({ onGetAccess, onSeeHowItWorks }: HeroProps) {
  const headlineWords = "Know what to stock. Get paid faster. Grow your margin.".split(' ');

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center bg-[#0A0A0A] overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-radial" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text */}
          <div className="order-2 lg:order-1">
            {/* Eyebrow Tag */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-6"
            >
              WOGOM
            </motion.span>

            {/* Headline with word-by-word animation */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] mb-6">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.1 + index * 0.06,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  className="inline-block mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-lg md:text-xl text-[#A1A1AA] leading-relaxed mb-8 max-w-lg"
            >
              WOGOM gives India's retailers clarity on demand, access to working 
              capital, and the tools to build a better business.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <MagneticButton onClick={onGetAccess}>
                Get Early Access
              </MagneticButton>
              <MagneticButton variant="secondary" onClick={onSeeHowItWorks}>
                See How It Works
              </MagneticButton>
            </motion.div>

            {/* Social Proof */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-sm text-[#71717A]"
            >
              10,000+ retailers. 500+ brands. One platform.
            </motion.p>
          </div>

          {/* Right Column - Phone Mockup */}
          <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
            <PhoneMockup 
              imageSrc="/images/credit-status.png"
              alt="WOGOM Credit Status Screen"
              className="w-[280px] sm:w-[320px] lg:w-[360px]"
              rotation={-8}
            />

            {/* Floating Badges */}
            <div className="absolute -left-4 sm:left-0 lg:-left-8 top-1/4">
              <FloatingBadge variant="green" delay={0}>
                ₹2,50,000 credit approved
              </FloatingBadge>
            </div>

            <div className="absolute -right-4 sm:right-0 lg:-right-4 top-1/3">
              <FloatingBadge variant="amber" delay={0.2}>
                High demand: Parle-G 5kg
              </FloatingBadge>
            </div>

            <div className="absolute left-1/4 -bottom-4">
              <FloatingBadge variant="blue" delay={0.4}>
                Order placed — 48hr delivery
              </FloatingBadge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
