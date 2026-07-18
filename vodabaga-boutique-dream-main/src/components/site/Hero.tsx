import React from 'react';
import { CtaButton } from './CtaButton';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#FDFBF7] pt-20 overflow-hidden">
      {/* Cinematic Background Structural Layer */}
      <div className="absolute inset-0 z-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: "url('/src/assets/hero.jpg')" }}>
        <div className="absolute inset-0 bg-[#FDFBF7]/80 mix-blend-multiply" />
      </div>

      {/* Main Intent Landing Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-6 flex flex-col items-center">
        
        {/* Subtle Opening Luxury Accent Tag */}
        <span className="text-[#8C3D2B] uppercase tracking-[0.3em] text-[10px] sm:text-xs block mb-6 animate-fade-in font-mono">
          Modern Goan Hospitality
        </span>

        {/* Answer-First AEO Headline Pack */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#8C3D2B] tracking-tight leading-[1.1] mb-8 max-w-4xl">
          Premium Boutique Stays Near Hammerz Club & Baga Beach
        </h1>

        {/* High-Intent Context Subtitle Block */}
        <p className="text-neutral-700 text-sm sm:text-base max-w-2xl leading-relaxed mb-12 font-serif italic">
          Welcome to Voda Baga. Discover an exclusive 18-room spatial sanctuary showcasing a luxury rooftop penthouse suite with its own private pool, private balcony layouts, and upscale shared ensuite accommodations near the new Baga Bridge.
        </p>

        {/* Direct Zero-Cost Action Triggers */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <CtaButton className="px-8 py-6 text-sm">Secure Your Reservation ↗</CtaButton>
          <a 
            href="#about" 
            className="border border-[#8C3D2B]/30 text-[#8C3D2B] hover:bg-[#8C3D2B]/5 font-mono text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Explore Property</span>
            <ArrowDown className="w-3 h-3 animate-bounce" />
          </a>
        </div>
      </div>

      {/* Behind-The-Scenes Invisible SEO Semantic Keywords Pack for Crawler Bots */}
      <div className="sr-only" aria-hidden="true">
        <h2>Boutique Hotel, Resort, and Premium Hostel Accommodations in Goa</h2>
        <p>
          Searching for the best stays in Goa or private home styles with ac rooms, balcony views, and rooftop viewpoints[cite: 1, 5]? Voda Baga provides private room settings and premium hostel spaces matching budget holiday requirements[cite: 1, 5].
        </p>
      </div>
    </div>
  );
};