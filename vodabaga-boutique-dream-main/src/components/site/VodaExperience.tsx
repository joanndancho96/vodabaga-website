import React from 'react';
import { Phone, Compass, Sparkles, Car } from 'lucide-react';

export const VodaServices: React.FC = () => {
  const WHATSAPP_NUMBER = "918468852109"; // Official Business Inbound Pipeline

  const triggerServiceInquiry = (serviceName: string) => {
    const defaultText = encodeURIComponent(
      `Hi Voda Baga, I am reviewing your website and would like to check details & arrange: *${serviceName}* during my upcoming stay.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${defaultText}`, '_blank');
  };

  const services = [
    { name: 'Airport Transfers (Paid)', icon: Car, desc: 'Effortless prepaid transit tracking right to Baga.' },
    { name: 'Local Cab Service', icon: Phone, desc: 'On-demand local vehicles for premium Goa exploration.' },
    { name: 'Car & Scooter Rentals', icon: Compass, desc: 'Rent certified rides to explore coastal tracks at your leisure.' },
    { name: 'Special Room Decoration', icon: Sparkles, desc: 'Custom designs for Birthdays, Honeymoons, Proposals & Anniversaries.' }
  ];

  return (
    <section className="py-24 bg-[#FDFBF7] px-6 border-t border-[#8C3D2B]/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#8C3D2B] uppercase tracking-widest text-xs block mb-3 font-mono">Premium Enhancements</span>
          <h2 className="text-4xl font-serif text-[#8C3D2B] tracking-tight">Guest Services & Arrangements</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc) => {
            const IconComponent = svc.icon;
            return (
              <div 
                key={svc.name}
                onClick={() => triggerServiceInquiry(svc.name)}
                className="border border-[#8C3D2B]/10 p-8 cursor-pointer hover:border-[#8C3D2B] transition-all duration-300 group bg-white shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-none bg-[#8C3D2B]/5 flex items-center justify-center mb-6 text-[#8C3D2B]">
                  <IconComponent className="w-6 h-6 transform group-hover:rotate-6 transition-transform" />
                </div>
                <h3 className="font-serif text-xl mb-3 text-[#8C3D2B]">{svc.name}</h3>
                <p className="text-xs text-neutral-600 mb-6 leading-relaxed">{svc.desc}</p>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C3D2B] border-b border-[#8C3D2B] pb-1">
                  Inquire via WhatsApp
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};