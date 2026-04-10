import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { MagneticButton } from '@/components/MagneticButton';

interface WhatChangesProps {
  onGetAccess: () => void;
}

const beforeItems = [
  'Stocking by gut feel and rep advice',
  'Credit tied to relationships and paperwork',
  'Brands with no data on your shelf',
  'Three calls to place one order',
  'Waiting 30–45 days for cash'
];

const afterItems = [
  'Order based on what\'s actually selling nearby',
  'A credit line that adjusts as your business grows',
  'Brands pay to understand and promote their placement',
  'One screen. Order from 500+ brands in minutes',
  'Working capital approved and deployed in 24 hours'
];

export function WhatChanges({ onGetAccess }: WhatChangesProps) {
  return (
    <section id="what-changes" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-4">
              WHAT CHANGES
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              This is what WOGOM replaces.
            </h2>
          </ScrollReveal>
        </div>

        {/* Before/After Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 relative">
          {/* Divider Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden md:block absolute left-1/2 top-0 w-px bg-[#27272A] -translate-x-1/2"
          />
          
          {/* Center Logo (Desktop) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-12 h-12 rounded-full bg-[#1E1E1E] border border-[#27272A] flex items-center justify-center">
              <span className="text-lg font-bold text-white">W</span>
            </div>
          </div>

          {/* Before Column */}
          <ScrollReveal direction="right" className="md:pr-12 mb-8 md:mb-0">
            <div className="bg-[#1E1E1E]/50 rounded-xl p-6 md:p-8">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-red-500 mb-6">
                Without WOGOM
              </span>
              
              <ul className="space-y-4">
                {beforeItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-[#A1A1AA]">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* After Column */}
          <ScrollReveal direction="left" className="md:pl-12">
            <div className="bg-[#1E1E1E]/50 rounded-xl p-6 md:p-8">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-green mb-6">
                With WOGOM
              </span>
              
              <ul className="space-y-4">
                {afterItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-accent-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-accent-green" />
                    </div>
                    <span className="text-white">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.4}>
          <div className="mt-16 text-center">
            <p className="text-xl text-white mb-6">Ready to make the shift?</p>
            <MagneticButton onClick={onGetAccess}>
              Get Early Access
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
