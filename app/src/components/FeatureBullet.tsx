import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureBulletProps {
  children: React.ReactNode;
  className?: string;
}

export function FeatureBullet({ children, className = '' }: FeatureBulletProps) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent-blue/20 flex items-center justify-center mt-0.5">
        <Check className="w-3 h-3 text-accent-blue" />
      </div>
      <span className="text-[#A1A1AA]">{children}</span>
    </div>
  );
}
