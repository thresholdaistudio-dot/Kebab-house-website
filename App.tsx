import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import USPSection from './components/USPSection';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import DeliverySection from './components/DeliverySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark font-sans text-gray-100 selection:bg-brand-orange selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <USPSection />
        <MenuSection />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
        <DeliverySection />
      </main>
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
