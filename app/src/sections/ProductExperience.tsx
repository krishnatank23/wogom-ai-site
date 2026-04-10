import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FeatureBullet } from '@/components/FeatureBullet';
import { ScrollReveal } from '@/components/ScrollReveal';
import { cn } from '@/lib/utils';

const products = [
  {
    tag: 'WOGOM Marketplace',
    tagColor: 'blue',
    headline: 'Your market, mapped in real time',
    features: [
      'Daily demand signals across 200+ product categories',
      'Order from 500+ verified FMCG brands in one screen',
      'Delivery tracking from brand warehouse to your door'
    ],
    linkText: 'Explore Marketplace',
    imageSrc: '/images/demand-view.png',
    imagePosition: 'left'
  },
  {
    tag: 'WoFi',
    tagColor: 'green',
    headline: 'Credit that grows as you grow',
    features: [
      'Dynamic credit lines: up to ₹5,00,000 based on sales performance',
      '24-hour approval. No collateral. No branch visit.',
      'Repay automatically from daily settlements'
    ],
    linkText: 'Explore WoFi',
    imageSrc: '/images/credit-status.png',
    imagePosition: 'right'
  },
  {
    tag: 'Brandverse',
    tagColor: 'purple',
    headline: 'Your shelf is worth more than you think',
    features: [
      'Brands bid for placement and promotions in your store',
      'You earn a share of every campaign that runs in your market',
      'See your Brandverse earnings dashboard in real time'
    ],
    linkText: 'Explore Brandverse',
    imageSrc: '/images/buying-assistant.png',
    imagePosition: 'left'
  }
];

export function ProductExperience() {
  return (
    <section id="product-experience" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {products.map((product, index) => (
          <div 
            key={product.tag}
            className={cn(
              'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center',
              index !== products.length - 1 && 'mb-20 md:mb-32'
            )}
          >
            {/* Image */}
            <ScrollReveal 
              direction={product.imagePosition === 'left' ? 'right' : 'left'}
              className={cn(
                product.imagePosition === 'right' && 'lg:order-2'
              )}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-xl border border-[#27272A] shadow-card"
              >
                <img 
                  src={product.imageSrc}
                  alt={product.headline}
                  className="w-full h-auto"
                />
              </motion.div>
            </ScrollReveal>

            {/* Content */}
            <ScrollReveal 
              direction={product.imagePosition === 'left' ? 'left' : 'right'}
              delay={0.1}
              className={cn(
                product.imagePosition === 'right' && 'lg:order-1'
              )}
            >
              {/* Tag */}
              <span className={cn(
                'inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4',
                product.tagColor === 'blue' && 'bg-accent-blue/15 text-accent-blue',
                product.tagColor === 'green' && 'bg-accent-green/15 text-accent-green',
                product.tagColor === 'purple' && 'bg-accent-purple/15 text-accent-purple'
              )}>
                {product.tag}
              </span>

              {/* Headline */}
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {product.headline}
              </h3>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {product.features.map((feature, fIndex) => (
                  <motion.li
                    key={fIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + fIndex * 0.08 }}
                  >
                    <FeatureBullet>{feature}</FeatureBullet>
                  </motion.li>
                ))}
              </ul>

              {/* Link */}
              <a 
                href="#"
                className={cn(
                  'inline-flex items-center gap-2 text-sm font-medium transition-colors',
                  product.tagColor === 'blue' && 'text-accent-blue',
                  product.tagColor === 'green' && 'text-accent-green',
                  product.tagColor === 'purple' && 'text-accent-purple',
                  'hover:opacity-80'
                )}
              >
                {product.linkText}
                <ArrowRight className="w-4 h-4" />
              </a>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
}
