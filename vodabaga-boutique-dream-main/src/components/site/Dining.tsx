import React from 'react';
import { Coffee, Wine, Utensils } from 'lucide-react';
import { CtaButton } from './CtaButton';

export const Dining: React.FC = () => {
  const diningFeatures = [
    {
      name: "Breakfast & Morning Spreads",
      icon: Coffee,
      desc: "Begin your Goan holiday with our carefully curated morning options, served daily with premium local hospitality."
    },
    {
      name: "The Lounge Bar",
      icon: Wine,
      desc: "Unwind after a day at Baga Beach or warm up before hitting Hammerz Night Club with our select beverage menu."
    },
    {
      name: "In-Room Service Menu",
      icon: Utensils,
      desc: "Enjoy boutique dining from the absolute comfort of your room, suite, or private rooftop penthouse setup."
    }
  ];

  return (
    <section id="dining" className="py-24 bg-white px-6 border-t border-[#8C3D2B]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Header Section */}
        <div className="text-center mb-20">
          <span className="text-[#8C3D2B] uppercase tracking-widest text-xs block mb-3 font-mono">Culinary Layout</span>
          <h2 className="text-4xl font-serif text-[#8C3D2B] tracking-tight">Restaurant & Bar Lounge</h2>
          <p className="text-neutral-500 text-sm mt-4 max-w-xl mx-auto leading-relaxed">
            From refreshing mid-day bites to evening lounge sips, our on-site kitchen keeps you fueled for the vibrant Baga lifestyle.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {diningFeatures.map((feat) => {
            const IconComponent = feat.icon;
            return (
              <div 
                key={feat.name} 
                className="border border-[#8C3D2B]/10 p-8 bg-[#FDFBF7] flex flex-col items-center text-center transition-all duration-300 hover:border-[#8C3D2B]"
              >
                <div className="w-12 h-12 rounded-full bg-[#8C3D2B]/5 flex items-center justify-center mb-6">
                  <IconComponent className="w-6 h-6 text-[#8C3D2B]" />
                </div>
                <h3 className="font-serif text-xl text-[#8C3D2B] mb-3">{feat.name}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Dynamic Placeholder Segment for Future Updates */}
        <div className="border border-[#8C3D2B]/10 p-8 bg-neutral-50 max-w-3xl mx-auto text-center">
          <h4 className="font-serif text-lg text-neutral-800 mb-2">Curated Local Flavors</h4>
          <p className="text-xs font-mono text-neutral-500 leading-relaxed max-w-xl mx-auto mb-6">
            Our kitchen menu layout is designed to prioritize freshness and regional variety. Specific seasonal menus, operating hours, and full culinary details are instantly manageable within your stay reservation profiles.
          </p>
          <CtaButton variant="outline">Explore Live Booking Portal ↗</CtaButton>
        </div>

      </div>
    </section>
  );
};