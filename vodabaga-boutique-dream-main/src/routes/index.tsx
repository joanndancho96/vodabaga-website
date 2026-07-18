import { createFileRoute } from '@tanstack/react-router';
import { Hero } from '@/components/site/Hero';
import { Intro } from '@/components/site/Intro';
import { Accommodations } from '@/components/site/Accommodations';
import { Dining } from '@/components/site/Dining';
import { ExploreBaga } from '@/components/site/ExploreBaga';
import { VodaServices } from '@/components/site/VodaExperience';
import { BlogSection } from '@/components/site/Blog';
import { Contact } from '@/components/site/Contact';
import { Footer } from '@/components/site/Footer';
import { Navbar } from '@/components/site/Navbar';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] selection:bg-[#8C3D2B]/20 selection:text-[#8C3D2B]">
      {/* Global Navigation Hub */}
      <Navbar />

      {/* Cinematic Hero Landing Screen */}
      <Hero />

      {/* Answer-First Editorial Introduction Section */}
      <div id="about">
        <Intro />
      </div>

      {/* 18-Room Core Inventory Display Matrix (No Pricing) */}
      <Accommodations />

      {/* WhatsApp Automated Guest Services Interface */}
      <VodaServices />

      {/* Restaurant, Bar Lounge, and In-Room Culinary Layout */}
      <Dining />

      {/* GEO & Local Maps Pack Hyper-Targeting Section */}
      <ExploreBaga />

      {/* High-Authority Intent-Driven Editorial Blog Cluster */}
      <BlogSection />

      {/* Verified Corporate Contact Desk & Operational Policies */}
      <Contact />

      {/* Direct Brand Token and Global Footprint Strip */}
      <Footer />
    </div>
  );
}