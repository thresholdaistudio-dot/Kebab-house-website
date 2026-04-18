import React, { useEffect, useState } from 'react';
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
import AdminDashboard from './components/AdminDashboard';
import { SupabaseProvider } from './contexts/SupabaseContext';

function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(false);

  useEffect(() => {
    const handlePath = () => {
      setIsAdminRoute(window.location.pathname === '/admin');
    };
    handlePath();
    window.addEventListener('popstate', handlePath);
    return () => window.removeEventListener('popstate', handlePath);
  }, []);

  if (isAdminRoute) {
    return (
      <SupabaseProvider>
        <AdminDashboard />
      </SupabaseProvider>
    );
  }

  return (
    <SupabaseProvider>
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
    </SupabaseProvider>
  );
}

export default App;