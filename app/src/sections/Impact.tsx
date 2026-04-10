import { MetricCounter } from '@/components/MetricCounter';
import { ScrollReveal } from '@/components/ScrollReveal';
import { MagneticButton } from '@/components/MagneticButton';

interface ImpactProps {
  onGetAccess: () => void;
}

const metrics = [
  {
    value: 10000,
    suffix: '+',
    label: 'Retailers on Platform',
    context: 'Across 8 cities in India'
  },
  {
    value: 500,
    suffix: '+',
    label: 'Brand Partners',
    context: 'Including top FMCG companies'
  },
  {
    value: 50,
    prefix: '₹',
    suffix: ' Cr+',
    label: 'Credit Deployed',
    context: 'Through WoFi in 12 months'
  },
  {
    value: 3.2,
    suffix: 'x',
    label: 'Average Margin Improvement',
    context: 'For Brandverse retailers vs. control group',
    decimals: 1
  }
];

export function Impact({ onGetAccess }: ImpactProps) {
  return (
    <section id="impact" className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414] to-transparent opacity-50" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-4">
              IMPACT
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              The numbers speak for themselves.
            </h2>
          </ScrollReveal>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 mb-16">
          {metrics.map((metric, index) => (
            <div 
              key={metric.label}
              className="relative"
            >
              <MetricCounter
                value={metric.value}
                suffix={metric.suffix}
                prefix={metric.prefix}
                label={metric.label}
                context={metric.context}
                decimals={metric.decimals}
              />
              
              {/* Divider (not on last item or mobile) */}
              {index < metrics.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-[#27272A]" />
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center">
            <p className="text-xl text-white mb-6">Join them. Get early access.</p>
            <MagneticButton onClick={onGetAccess}>
              Get Early Access
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
