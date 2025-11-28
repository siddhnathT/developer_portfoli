import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import CareerGrowth from './components/CareerGrowth';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import InteractiveBackground from './components/InteractiveBackground';
import RevealOnScroll from './components/RevealOnScroll';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <LanguageProvider>
      <div className="bg-dark min-h-screen font-sans selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden">
        {/* Interactive Background */}
        <InteractiveBackground />

        {/* Overlay gradient for content readability */}
        <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-transparent via-dark/50 to-dark/80"></div>

        <Header />

        <main className="relative z-10">
          <Hero />

          <RevealOnScroll>
            <Stats />
          </RevealOnScroll>

          <RevealOnScroll>
            <CareerGrowth />
          </RevealOnScroll>

          <RevealOnScroll>
            <About />
          </RevealOnScroll>

          <RevealOnScroll>
            <Experience />
          </RevealOnScroll>

          <RevealOnScroll>
            <Projects />
          </RevealOnScroll>

          <RevealOnScroll>
            <Skills />
          </RevealOnScroll>

          <RevealOnScroll>
            <Certifications />
          </RevealOnScroll>

          <RevealOnScroll>
            <Education />
          </RevealOnScroll>

          <RevealOnScroll>
            <Contact />
          </RevealOnScroll>
        </main>

        <Footer />
        <Chatbot />
      </div>
    </LanguageProvider>
  );
}

export default App;