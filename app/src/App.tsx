import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EmailModal } from '@/components/EmailModal';
import { Hero } from '@/sections/Hero';
import { TheSystem } from '@/sections/TheSystem';
import { TheShift } from '@/sections/TheShift';
import { TheFramework } from '@/sections/TheFramework';
import { WhatChanges } from '@/sections/WhatChanges';
import { HowItWorks } from '@/sections/HowItWorks';
import { ProductExperience } from '@/sections/ProductExperience';
import { WhyWogom } from '@/sections/WhyWogom';
import { Impact } from '@/sections/Impact';
import { Vision } from '@/sections/Vision';

function App() {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const handleGetAccess = () => {
    setIsEmailModalOpen(true);
  };

  const handleSeeHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSeeInAction = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartOrder = () => {
    setIsEmailModalOpen(true);
  };

  const handleForInvestors = () => {
    setIsEmailModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar onGetAccess={handleGetAccess} />
      
      <main>
        <Hero 
          onGetAccess={handleGetAccess}
          onSeeHowItWorks={handleSeeHowItWorks}
        />
        
        <TheSystem />
        
        <TheShift />
        
        <TheFramework onSeeInAction={handleSeeInAction} />
        
        <WhatChanges onGetAccess={handleGetAccess} />
        
        <HowItWorks onStartOrder={handleStartOrder} />
        
        <ProductExperience />
        
        <WhyWogom />
        
        <Impact onGetAccess={handleGetAccess} />
        
        <Vision 
          onGetAccess={handleGetAccess}
          onForInvestors={handleForInvestors}
        />
      </main>

      <Footer />

      <EmailModal 
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
      />
    </div>
  );
}

export default App;
