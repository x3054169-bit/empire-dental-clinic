/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { useLenis } from '@/hooks/useLenis';
import SEO from '@/components/SEO';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Map from '@/components/Map';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import MobileActions from '@/components/MobileActions';

export default function App() {
  // Initialize Lenis smooth scrolling
  useLenis();

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-white selection:bg-brand-100 selection:text-brand-900 pb-20 md:pb-0">
        <SEO />
        
        {/* Navigation */}
        <Navbar />
        
        <main>
          {/* Hero Section */}
          <Hero />
          
          {/* Services Section */}
          <Services />
          
          {/* About Section */}
          <About />
          
          {/* Reviews Section */}
          <Reviews />
          
          {/* FAQ Section */}
          <FAQ />
          
          {/* Contact & Timings Section */}
          <Contact />
          
          {/* Map Section */}
          <Map />
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Floating Actions */}
        <div className="hidden md:block">
          <WhatsAppButton />
        </div>
        
        {/* Mobile Bottom Bar */}
        <MobileActions />
      </div>
    </HelmetProvider>
  );
}
