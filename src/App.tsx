import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { Showcase } from './components/Showcase';
import { OrderForm } from './components/OrderForm';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { PACKAGES } from './data/catalog';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(PACKAGES[1].id);

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1E1B4B]">
      <Navbar />
      <main>
        <Hero />
        <Services
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
        <HowItWorks />
        <Showcase />
        <OrderForm
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
