import React, { useState, useEffect } from 'react';
import { useScrollReveal, useParallax } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import StatsBar from './components/StatsBar';
import Services from './components/Services';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [page, setPage] = useState<'main' | 'admin'>(() => {
    return window.location.hash === '#/admin' ? 'admin' : 'main';
  });

  useScrollReveal();
  useParallax();

  // Handle hash-based routing
  useEffect(() => {
    const handleHash = () => {
      setPage(window.location.hash === '#/admin' ? 'admin' : 'main');
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Re-trigger scroll reveals when page changes to main
  useEffect(() => {
    if (page === 'main') {
      // Small delay to let DOM render
      const timer = setTimeout(() => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('active');
              }
            });
          },
          { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [page]);

  if (page === 'admin') {
    return <AdminPanel onBack={() => { window.location.hash = ''; setPage('main'); }} />;
  }

  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <StatsBar />
      <Services />
      <Timeline />
      <Testimonials />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  );
};

export default App;
