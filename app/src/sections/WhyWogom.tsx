import { motion } from 'framer-motion';
import { Database, Smartphone, TrendingUp, Shield } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { cn } from '@/lib/utils';

const cards = [
  {
    icon: Database,
    headline: 'Not theory. Transaction data.',
    body: 'WOGOM learns from millions of real transactions — not surveys. Every recommendation reflects what\'s actually moving.',
    color: 'blue'
  },
  {
    icon: Smartphone,
    headline: 'For the retailer, not the enterprise.',
    body: 'No complex dashboards. No training required. Built for a retailer who has 30 seconds — not 30 minutes.',
    color: 'green'
  },
  {
    icon: TrendingUp,
    headline: 'We grow when you grow.',
    body: 'WOGOM takes a cut when you transact — not a subscription fee. Our success is tied directly to yours.',
    color: 'amber'
  },
  {
    icon: Shield,
    headline: 'Your data is yours.',
    body: 'WOGOM never sells individual retailer data to brands. Insights are aggregated. Your competitors can\'t see your numbers.',
    color: 'purple'
  }
];

export function WhyWogom() {
  return (
    <section id="why-wogom" className="py-20 md:py-32 bg-[#141414]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-4">
              WHY WOGOM
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Built for the retailer who's been underserved.
            </h2>
          </ScrollReveal>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          {cards.map((card, index) => (
            <ScrollReveal 
              key={card.headline}
              delay={index < 2 ? 0 : 0.15}
            >
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="bg-[#1E1E1E] rounded-xl p-6 md:p-8 border border-[#27272A] hover:border-[#3F3F46] hover:shadow-card-hover transition-all duration-250"
              >
                {/* Icon */}
                <div className={cn(
                  'w-12 h-12 rounded-lg flex items-center justify-center mb-4',
                  card.color === 'blue' && 'bg-accent-blue/15',
                  card.color === 'green' && 'bg-accent-green/15',
                  card.color === 'amber' && 'bg-[#F59E0B]/15',
                  card.color === 'purple' && 'bg-accent-purple/15'
                )}>
                  <card.icon className={cn(
                    'w-6 h-6',
                    card.color === 'blue' && 'text-accent-blue',
                    card.color === 'green' && 'text-accent-green',
                    card.color === 'amber' && 'text-[#F59E0B]',
                    card.color === 'purple' && 'text-accent-purple'
                  )} />
                </div>

                {/* Headline */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {card.headline}
                </h3>

                {/* Body */}
                <p className="text-[#A1A1AA] text-base leading-relaxed">
                  {card.body}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Credibility Statement */}
        <ScrollReveal delay={0.3}>
          <div className="border-l-4 border-accent-blue pl-6 py-4">
            <p className="text-lg md:text-xl italic text-[#71717A] max-w-3xl">
              "WOGOM was built by people who spent years on the ground with Indian retailers. We know what the problem actually is."
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
