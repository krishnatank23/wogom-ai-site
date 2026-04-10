import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface MetricCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  context?: string;
  decimals?: number;
}

export function MetricCounter({ 
  value, 
  suffix = '', 
  prefix = '',
  label, 
  context = '',
  decimals = 0
}: MetricCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      
      const duration = 1500;
      const startTime = performance.now();
      
      const easeOutQuart = (t: number): number => {
        return 1 - Math.pow(1 - t, 4);
      };

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        const currentCount = value * easedProgress;
        
        setCount(Number(currentCount.toFixed(decimals)));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value, decimals, hasAnimated]);

  return (
    <motion.div 
      ref={ref}
      className="text-center px-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-5xl md:text-6xl font-bold text-white mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm font-semibold text-accent-blue mb-1">
        {label}
      </div>
      <div className="text-xs text-[#71717A]">
        {context}
      </div>
    </motion.div>
  );
}
