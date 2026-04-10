import { motion } from 'framer-motion';
import { StepCard } from '@/components/StepCard';
import { ScrollReveal } from '@/components/ScrollReveal';
import { MagneticButton } from '@/components/MagneticButton';

interface HowItWorksProps {
  onStartOrder: () => void;
}

export function HowItWorks({ onStartOrder }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-[#141414]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-4">
              HOW IT WORKS
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              From demand signal to delivery. In one flow.
            </h2>
          </ScrollReveal>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:block absolute top-[200px] left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-[#27272A] to-transparent"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            <StepCard
              stepNumber="01"
              headline="See what's moving in your market"
              body="The Demand View shows product-level sell-through rates, trending SKUs, and regional signals — updated daily."
              imageSrc="/images/demand-view.png"
              rotation={-2}
              delay={0}
            />
            
            <StepCard
              stepNumber="02"
              headline="Your Buying Assistant tells you what to order"
              body="Based on your sales history and local demand, WOGOM surfaces the right SKUs, right quantities, right now."
              imageSrc="/images/buying-assistant.png"
              rotation={0}
              delay={0.2}
            />
            
            <StepCard
              stepNumber="03"
              headline="Order directly. Pay with your WoFi credit."
              body="Place the order in seconds. Use your dynamic credit line to fund it. Track delivery in real time."
              imageSrc="/images/credit-status.png"
              rotation={2}
              delay={0.4}
            />
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.5}>
          <div className="mt-16 text-center">
            <MagneticButton onClick={onStartOrder}>
              Start your first order
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
