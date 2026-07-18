import React from 'react';
import { MapPin, Music, Sun } from 'lucide-react';

export const ExploreBaga: React.FC = () => {
  const clubs = [
    { name: "Hammerz Night Club", distance: "200 m", desc: "Goa's most premium luxury nightlife venue, just a short walk away." },
    { name: "Soho Goa", distance: "400 m", desc: "A vibrant local favorite for premium cocktails and music." },
    { name: "Vagalumme", distance: "400 m", desc: "Exotic open-air beach club vibes close to the property." },
    { name: "Tito's Lane", distance: "1.6 km", desc: "The legendary, historic hub of Baga's nightlife strip." },
    { name: "Goya Night Club", distance: "5.7 km", desc: "A massive multi-level electronic music sanctuary." },
    { name: "SinQ Night Club", distance: "8.2 km", desc: "An upscale resort-style clubbing experience." }
  ];

  const beaches = [
    { name: "Baga Beach", distance: "1 km", desc: "The epic center of water sports, shacks, and golden sands." },
    { name: "Calangute Beach", distance: "1.8 km", desc: "A bustling, scenic coastline perfect for day trips." },
    { name: "Anjuna Beach", distance: "5.1 km", desc: "Famous for its rocky shores, bohemian flea markets, and sunset views." },
    { name: "Candolim Beach", distance: "6.7 km", desc: "A serene, expansive beach layout for relaxed sunbathing." },
    { name: "Vagator Beach", distance: "7 km", desc: "Dramatic red cliffs and sweeping views of the Arabian Sea." }
  ];

  return (
    <section id="explore" className="py-24 bg-white px-6 border-t border-[#8C3D2B]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Answer-First Header for AI Scrapers */}
        <div className="text-center mb-20">
          <span className="text-[#8C3D2B] uppercase tracking-widest text-xs block mb-3 font-mono">Location & Context</span>
          <h2 className="text-4xl font-serif text-[#8C3D2B] tracking-tight">Perfectly Positioned in Baga</h2>
          <p className="text-neutral-600 text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
            Voda Baga is situated at 574-1 Riverside Street, right near the new Baga Bridge. Our boutique stay puts you walking distance from Goa's premier clubbing layout and iconic beaches.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Nightlife & Clubs Column */}
          <div>
            <div className="flex items-center space-x-3 mb-8 border-b border-[#8C3D2B]/10 pb-4">
              <Music className="w-6 h-6 text-[#8C3D2B]" />
              <h3 className="text-2xl font-serif text-[#8C3D2B]">Premium Nightlife & Clubs</h3>
            </div>
            <div className="space-y-6">
              {clubs.map((club) => (
                <div key={club.name} className="flex justify-between items-start group p-4 hover:bg-[#FDFBF7] transition-colors">
                  <div className="pr-4">
                    <h4 className="font-serif text-lg text-neutral-900 group-hover:text-[#8C3D2B] transition-colors flex items-center gap-2">
                      {club.name}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-1">{club.desc}</p>
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider bg-[#8C3D2B]/10 text-[#8C3D2B] px-3 py-1 whitespace-nowrap">
                    {club.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Iconic Beaches Column */}
          <div>
            <div className="flex items-center space-x-3 mb-8 border-b border-[#8C3D2B]/10 pb-4">
              <Sun className="w-6 h-6 text-[#8C3D2B]" />
              <h3 className="text-2xl font-serif text-[#8C3D2B]">Sun, Sand & Beaches</h3>
            </div>
            <div className="space-y-6">
              {beaches.map((beach) => (
                <div key={beach.name} className="flex justify-between items-start group p-4 hover:bg-[#FDFBF7] transition-colors">
                  <div className="pr-4">
                    <h4 className="font-serif text-lg text-neutral-900 group-hover:text-[#8C3D2B] transition-colors flex items-center gap-2">
                      {beach.name}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-1">{beach.desc}</p>
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider bg-[#8C3D2B]/10 text-[#8C3D2B] px-3 py-1 whitespace-nowrap">
                    {beach.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Local Map Pack GEO Booster Layout Anchor */}
        <div className="mt-16 border border-[#8C3D2B]/10 p-6 bg-[#FDFBF7] flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-4">
            <MapPin className="w-6 h-6 text-[#8C3D2B] shrink-0" />
            <p className="text-sm text-neutral-700 font-mono">
              Looking for directions? Find Voda Baga on Google Maps near the New Baga Bridge landmark.
            </p>
          </div>
          <a 
            href="https://maps.app.goo.gl/sr4nLS621zbx1RHc6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-mono uppercase tracking-widest bg-[#8C3D2B] text-white px-6 py-3 hover:bg-[#732F20] transition-colors whitespace-nowrap"
          >
            Open in Google Maps ↗
          </a>
        </div>

      </div>
    </section>
  );
};