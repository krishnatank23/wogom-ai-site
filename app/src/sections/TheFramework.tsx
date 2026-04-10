import { ArrowRight } from 'lucide-react';
import { PillarCard } from '@/components/PillarCard';
import { ScrollReveal } from '@/components/ScrollReveal';
import { MagneticButton } from '@/components/MagneticButton';

interface TheFrameworkProps {
  onSeeInAction: () => void;
}

export function TheFramework({ onSeeInAction }: TheFrameworkProps) {
  return (
    <section id="framework" className="py-20 md:py-32 bg-[#141414]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-4">
              THE FRAMEWORK
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Everything WOGOM does comes back to three things.
            </h2>
          </ScrollReveal>
        </div>

        {/* Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          <PillarCard
            number="01"
            headline="Clarity"
            product="WOGOM Marketplace"
            body="Know what's selling in your area, before you place an order. Every stocking decision backed by real demand."
            color="blue"
            delay={0}
          />
          
          <PillarCard
            number="02"
            headline="Credit"
            product="WoFi"
            body="A credit line that grows with your business. Based on how you sell — not on who you know."
            color="green"
            delay={0.1}
          />
          
          <PillarCard
            number="03"
            headline="Growth"
            product="Brandverse"
            body="Brands compete for visibility in your store. You get better margins and a share of the media revenue."
            color="purple"
            delay={0.2}
          />
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center">
            <MagneticButton variant="secondary" onClick={onSeeInAction}>
              <span className="flex items-center gap-2">
                See it in action
                <ArrowRight className="w-4 h-4" />
              </span>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
