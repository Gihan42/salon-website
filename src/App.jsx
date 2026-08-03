import React, { useState, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import About from './components/About/About';
import Services from './components/Services/Services';
import Gallery from './components/Gallery/Gallery';
import Team from './components/Team/Team';
import Testimonials from './components/Testimonials/Testimonials';
import Reviews from './components/Reviews/Reviews';
import Booking from './components/Booking/Booking';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ScrollTrimmer from './components/FloatingObjects/ScrollTrimmer';
import { HangingVinesTop, FloatingForestLeaves } from './components/FloatingObjects/ForestVines';
import './styles/globals.css';
import './styles/animations.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <AuthProvider>
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {!isLoading && (
        <>
          <HangingVinesTop />
          <FloatingForestLeaves />
          <Navbar />
          <ScrollTrimmer />
          <main>
            <Hero />
            <Stats />
            <About />
            <Services />
            <Gallery />
            <Team />
            <Testimonials />
            <Reviews />
            <Booking />
            <Contact />
          </main>
          <Footer />
        </>
      )}

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--black-card)',
            color: 'var(--text-primary)',
            border: '1px solid rgba(201, 168, 76, 0.2)',
            borderRadius: '12px',
            fontFamily: 'Inter, sans-serif',
          },
          success: {
            iconTheme: {
              primary: '#C9A84C',
              secondary: '#0A0A0A',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#ffffff',
            },
          },
        }}
      />
    </AuthProvider>
  );
}

export default App;
