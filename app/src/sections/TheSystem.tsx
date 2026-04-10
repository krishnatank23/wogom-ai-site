import { ProductCard } from '@/components/ProductCard';
import { ScrollReveal } from '@/components/ScrollReveal';

export function TheSystem() {
  return (
    <section id="system" className="py-20 md:py-32 bg-[#141414]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-accent-blue mb-4">
              THE SYSTEM
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Three products. One platform. Zero gaps.
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">
              Every problem a retailer faces — from knowing what to stock, to getting 
              paid for it — solved in one place.
            </p>
          </ScrollReveal>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <ProductCard
            tag="Discovery"
            tagColor="blue"
            headline="See what's selling before you stock it"
            body="Real-time demand signals from your region. Order from verified brands. Track every delivery."
            linkText="Learn more"
            delay={0}
          />
          
          <ProductCard
            tag="Money"
            tagColor="green"
            headline="Working capital, when you need it"
            body="Dynamic credit lines tied to your actual sales — not just your credit history. Get funded in 24 hours."
            linkText="Learn more"
            delay={0.12}
          />
          
          <ProductCard
            tag="Margin"
            tagColor="purple"
            headline="More revenue from the same shelf"
            body="Brands pay to place, promote, and understand their presence in your store. You get a cut."
            linkText="Learn more"
            delay={0.24}
          />
        </div>
      </div>
    </section>
  );
}
