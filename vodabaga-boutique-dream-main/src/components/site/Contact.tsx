import React from 'react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const PHONE_NUMBER = "+918468852109";
  const WHATSAPP_NUMBER = "918468852109";
  const EMAIL_ADDRESS = "reservations@vodabaga.com";
  const FULL_ADDRESS = "574-1 Riverside Street, Near new Baga Bridge, Baga, Goa 403509";
  const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/sr4nLS621zbx1RHc6";

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent("Hi Voda Baga, I am reviewing your website and would like to inquire about room availability.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#FDFBF7] px-6 border-t border-[#8C3D2B]/10">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <span className="text-[#8C3D2B] uppercase tracking-widest text-xs block mb-3 font-mono">Connect With Us</span>
          <h2 className="text-4xl font-serif text-[#8C3D2B] tracking-tight">Reservations & Inquiries</h2>
          <p className="text-neutral-600 text-sm mt-4 max-w-xl mx-auto">
            Have questions about our rooms, suites, or shared dormitory spaces? Get in touch directly with our front desk team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Contact Methods Card */}
          <div className="border border-[#8C3D2B]/10 p-8 bg-white flex flex-col justify-between">
            <div className="space-y-8">
              <h3 className="font-serif text-2xl text-[#8C3D2B] mb-6">Direct Channels</h3>
              
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-6 text-[#8C3D2B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-1">Our Location</h4>
                  <p className="text-sm text-neutral-800 leading-relaxed font-serif">{FULL_ADDRESS}</p>
                  <a 
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[#8C3D2B] border-b border-[#8C3D2B] pb-0.5 mt-2 inline-block hover:text-[#732F20] hover:border-[#732F20]"
                  >
                    Get Directions ↗
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="w-5 h-5 text-[#8C3D2B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-1">Email Inquiries</h4>
                  <a 
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="text-sm font-serif text-neutral-800 hover:text-[#8C3D2B] transition-colors"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-5 h-5 text-[#8C3D2B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-1">Call / Reception</h4>
                  <a 
                    href={`tel:${PHONE_NUMBER}`}
                    className="text-sm font-serif text-neutral-800 hover:text-[#8C3D2B] transition-colors"
                  >
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Action WhatsApp Button */}
            <div className="mt-12 pt-6 border-t border-[#8C3D2B]/10">
              <button
                onClick={handleWhatsAppChat}
                className="w-full flex items-center justify-center space-x-2 bg-[#8C3D2B] text-white p-4 text-xs font-mono uppercase tracking-widest hover:bg-[#732F20] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Instantly via WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Operational Polices Card (GEO / Search Value Builder) */}
          <div className="border border-[#8C3D2B]/10 p-8 bg-white/50 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl text-[#8C3D2B] mb-6">Stay Rules & Check-In</h3>
              <div className="grid grid-cols-2 gap-6 font-mono text-xs tracking-wider">
                <div className="border border-[#8C3D2B]/10 p-4 bg-white">
                  <span className="text-neutral-500 block mb-1">Check-In Time</span>
                  <span className="text-lg font-serif text-[#8C3D2B]">02:00 PM</span>
                </div>
                <div className="border border-[#8C3D2B]/10 p-4 bg-white">
                  <span className="text-neutral-500 block mb-1">Check-Out Time</span>
                  <span className="text-lg font-serif text-[#8C3D2B]">11:00 AM</span>
                </div>
              </div>

              <ul className="mt-8 space-y-3 font-mono text-xs text-neutral-600 list-disc pl-4 leading-relaxed">
                <li>Languages Spoken: English and Hindi at front desk[cite: 5].</li>
                <li>Smoking Policy: Permitted inside designated hotel zones only[cite: 5].</li>
                <li>Pet Policy: Strict property guidelines—no pets allowed on premises[cite: 5].</li>
                <li>Accepted Frameworks: Cash, Debit/Credit Cards, and UPI apps (GPay, PhonePe)[cite: 5].</li>
              </ul>
            </div>

            <div className="mt-8 p-4 border border-[#8C3D2B]/10 bg-[#8C3D2B]/5 font-serif text-xs text-neutral-700 italic">
              *Please note: Room verification, inventory locks, and balance checkouts are handled securely outside this site within the Crocadilo Guest Hub[cite: 1, 2, 3].
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};