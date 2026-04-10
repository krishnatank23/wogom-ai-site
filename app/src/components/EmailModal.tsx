import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmailModal({ isOpen, onClose }: EmailModalProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setEmail('');
      setIsSubmitted(false);
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-[#1E1E1E] border-[#27272A] text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white">
            {isSubmitted ? 'You\'re on the list!' : 'Get Early Access'}
          </DialogTitle>
        </DialogHeader>

        {isSubmitted ? (
          <div className="flex flex-col items-center py-8">
            <div className="w-16 h-16 rounded-full bg-accent-green/20 flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-accent-green" />
            </div>
            <p className="text-[#A1A1AA] text-center">
              We'll be in touch soon with next steps.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <p className="text-[#A1A1AA] text-sm">
              Join thousands of retailers getting early access to WOGOM.
            </p>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#0A0A0A] border-[#27272A] text-white placeholder:text-[#71717A] h-12"
              required
            />
            <Button 
              type="submit"
              className="w-full h-12 bg-accent-blue hover:bg-blue-600 text-white font-semibold"
            >
              Join the Waitlist
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
