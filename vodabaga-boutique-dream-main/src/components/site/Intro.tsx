import React from 'react';
import { ShieldCheck, MapPin, Award } from 'lucide-react';

export const Intro: React.FC = () => {
  return (
    <section className="py-24 bg-white px-6 border-t border-[#8C3D2B]/10">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Main Editorial Text Layout Block */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[#8C3D2B] uppercase tracking-widest text-xs block font-mono">
              The Voda Baga Vision
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#8C3D2B] tracking-tight leading-tight">
              Elegant, Intimate, and Modern Goan Hospitality[cite: 1, 2]
            </h2>
            <p className="text-neutral-700 text-sm sm:text-base leading-relaxed font-serif italic pt-2">
              "Experience a premium boutique stay layout meticulously curated to offer refined comfort and maximum convenience steps from the most dynamic pulse of Baga."[cite: 1, 2, 5]
            </p>
            <p className="text-neutral-600 text-sm leading-relaxed pt-2">
              Voda Baga features a distinct, boutique spatial footprint comprising exactly 18 meticulously maintained room inventories[cite: 1, 5]. Strategically situated at 574-1 Riverside Street right near the new Baga Bridge, our property introduces an approachable luxury standard to holiday travelers, backpackers, and groups seeking unmatched local proximity[cite: 1, 2, 5].
            </p>
          </div>

          {/* Core Trust & Authority Matrix Grid (GEO & AEO Booster) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            
            <div className="border border-[#8C3D2B]/10 p-6 bg-[#FDFBF7] flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-[#8C3D2B] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#8C3D2B] mb-2">Prime Proximity Niche</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Perfectly positioned a mere 200 meters walking distance from the ultra-premium Hammerz Night Club and exactly 1 km from the golden sands of Baga Beach[cite: 1, 5].
                </p>
              </div>
            </div>

            <div className="border border-[#8C3D2B]/10 p-6 bg-[#FDFBF7] flex items-start space-x-4">
              <ShieldCheck className="w-6 h-6 text-[#8C3D2B] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#8C3D2B] mb-2">Zero-Interruption Stays</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Relax with total peace of mind. Our state-of-the-art power backup generator system seamlessly covers the entire property layout[cite: 1, 2, 3].
                </p>
              </div>
            </div>

            <div className="border border-[#8C3D2B]/10 p-6 bg-[#FDFBF7] flex items-start space-x-4">
              <Award className="w-6 h-6 text-[#8C3D2B] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#8C3D2B] mb-2">Tailored Spatial Variety</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Whether booking our exclusive rooftop penthouse featuring an ensuite private pool or choosing our upscale ensuite dormitory spaces, find your exact comfort tier[cite: 1, 5].
                </p>
              </div>
            </div>

          </div>
          
        </div>

      </div>
    </section>
  );
};