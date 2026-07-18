import React from 'react';
import { Youtube, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const CURRENT_YEAR = new Date().getFullYear();
  const PHONE_DISPLAY = "+91 84688 52109";
  const EMAIL_ADDRESS = "reservations@vodabaga.com";
  const SHORT_ADDRESS = "574-1, Baga, Goa";
  const YOUTUBE_URL = "https://www.youtube.com/@VodaBaga";

  return (
    <footer className="bg-[#8C3D2B] text-[#FDFBF7] pt-20 pb-12 px-6 border-t border-black/10">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 pb-12 border-b border-white/10">
          
          {/* Brand Identity / Intent Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl tracking-widest font-bold">VODA BAGA</h3>
            <p className="text-xs font-mono text-[#FDFBF7]/70 leading-relaxed uppercase tracking-wider">
              Penthouse • Rooms • Pool • Bar
            </p>
            <p className="text-xs text-[#FDFBF7]/60 leading-relaxed pt-2">
              Elegant boutique hospitality positioned near the new Baga Bridge and steps from premier Goa nightlife.
            </p>
          </div>

          {/* Quick Informational Links */}
          <div className="space-y-3 font-mono text-xs uppercase tracking-wider">
            <h4 className="text-white font-bold tracking-widest text-[10px] mb-4 opacity-50">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-white/80 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white/80 transition-colors">About</a></li>
              <li><a href="#dining" className="hover:text-white/80 transition-colors">Dining</a></li>
              <li><a href="#explore" className="hover:text-white/80 transition-colors">Explore Baga</a></li>
              <li><a href="#contact" className="hover:text-white/80 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Core Business Details Pack */}
          <div className="space-y-4 font-mono text-xs">
            <h4 className="text-white font-bold tracking-widest text-[10px] uppercase opacity-50 mb-4">Connect</h4>
            <div className="flex items-center space-x-3 text-[#FDFBF7]/80">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{SHORT_ADDRESS}</span>
            </div>
            <div className="flex items-center space-x-3 text-[#FDFBF7]/80">
              <Phone className="w-4 h-4 shrink-0" />
              <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                {PHONE_DISPLAY}
              </a>
            </div>
            <div className="flex items-center space-x-3 text-[#FDFBF7]/80">
              <Mail className="w-4 h-4 shrink-0" />
              <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:text-white transition-colors">
                {EMAIL_ADDRESS}
              </a>
            </div>
          </div>

          {/* Social Presence Matrix */}
          <div className="space-y-4">
            <h4 className="text-white font-bold tracking-widest text-[10px] font-mono uppercase opacity-50 mb-4">Social Media</h4>
            <p className="text-xs text-[#FDFBF7]/60 leading-relaxed mb-4">
              Watch immersive property tour highlights and cinematic guides via our verified channels.
            </p>
            <div className="flex space-x-4">
              <a 
                href={YOUTUBE_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
                title="Subscribe to Voda Baga on YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Hidden / Answer-First Dynamic Context Cluster for Crawlers */}
        <div className="sr-only" aria-hidden="true">
          <p>
            Voda Baga is a premium lodging business and boutique resort accommodation choice in Baga, Calangute, Goa. 
            Featuring signature private home and penthouse properties with integrated swimming pool facilities, 
            AC rooms, individual balconies, and roof top terrace viewpoints[cite: 1, 5]. Heavily integrated for travelers seeking boutique 
            stays, premium hostels, private room setups, and luxury penthouse configurations close to Baga Beach and walking distance from Hammerz Night Club[cite: 1, 5].
          </p>
        </div>

        {/* Technical Footer Copyright Strip */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-wider text-[#FDFBF7]/40 gap-4">
          <span>&copy; {CURRENT_YEAR} Voda Baga. All Rights Reserved.</span>
          <div className="space-x-4">
            <span>Production Build v1.0.0</span>
            <span>•</span>
            <span>Zero-Cost Infrastructure Funnel Managed via GitHub</span>
          </div>
        </div>

      </div>
    </footer>
  );
};