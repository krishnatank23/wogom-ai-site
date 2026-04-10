import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

const painPoints = [
  {
    number: '01',
    text: '40% of Indian retailers overstock slow-moving products every season'
  },
  {
    number: '02',
    text: '₹3,200 crore in working capital locked up in dead inventory — across India\'s kirana network'
  },
  {
    number: '03',
    text: 'Brands have no visibility into how their products perform at the last mile'
  },
  {
    number: '04',
    text: 'Credit for small retailers is tied to relationships and paperwork — not performance'
  }
];

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 1500;
      const startTime = performance.now();
      
      const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        
        setCount(Math.floor(value * easedProgress));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function TheShift() {
  return (
    <section id="shift" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <ScrollReveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-4">
              THE SHIFT
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white max-w-3xl">
              Running a store on guesswork costs more than you think.
            </h2>
          </ScrollReveal>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Pain Points */}
          <div className="space-y-6">
            {painPoints.map((point, index) => (
              <ScrollReveal key={point.number} delay={index * 0.15}>
                <div className="flex items-start gap-4 md:gap-6">
                  <span className="text-5xl md:text-6xl font-bold text-[#27272A] leading-none">
                    {point.number}
                  </span>
                  <p className="text-base md:text-lg text-[#A1A1AA] leading-relaxed pt-2">
                    {point.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Data Callout */}
          <ScrollReveal delay={0.3} direction="left">
            <div className="bg-[#1E1E1E] rounded-xl p-8 md:p-10 border-l-4 border-[#F59E0B]">
              <div className="text-6xl md:text-7xl font-bold text-white mb-3">
                ₹<AnimatedNumber value={3200} suffix=" Cr" />
              </div>
              <p className="text-lg text-[#A1A1AA]">
                locked in dead inventory across India
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Pivot Line */}
        <ScrollReveal delay={0.5}>
          <div className="mt-16 md:mt-20 text-center">
            <p className="text-2xl md:text-3xl font-bold text-white">
              WOGOM is built for what comes next.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
