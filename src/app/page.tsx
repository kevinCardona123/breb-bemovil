import Navigation from '@/components/sections/navigation';
import HeroSection from '@/components/sections/hero';
import ValueProposition from '@/components/sections/value-proposition';
import WhatIsBreb from '@/components/sections/what-is-breb';
import HowCobreEnhances from '@/components/sections/how-cobre-enhances';
import UseCasesSection from '@/components/sections/use-cases';
import CustomerBehavior from '@/components/sections/customer-behavior';
import ProcessSteps from '@/components/sections/process-steps';
import FaqSection from '@/components/sections/faq';
import FinalCta from '@/components/sections/final-cta';
import Footer from '@/components/sections/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <HeroSection />
        <ValueProposition />
        <WhatIsBreb />
        <HowCobreEnhances />
        
        
        <ProcessSteps />
        <FaqSection />
        <FinalCta />
        <Footer />
      </div>
    </main>
  );
}