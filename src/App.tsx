import { useState } from 'react';
import { BentoShowcase } from './components/BentoShowcase';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { VisitAndReserveSection } from './components/VisitAndReserveSection';
import { MenuCategory } from './data/oasisData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Todos');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#0B2B1C]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BentoShowcase onSelectDishFilter={setActiveCategory} />
        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <ReviewsSection />
        <VisitAndReserveSection />
      </main>
      <Footer />
    </div>
  );
}
