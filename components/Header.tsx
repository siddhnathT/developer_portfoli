import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Globe } from 'lucide-react';
import { getData } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const data = getData(language);
  const { PERSONAL_INFO, UI } = data;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: UI.nav.about, href: '#about' },
    { name: UI.nav.experience, href: '#experience' },
    { name: UI.nav.projects, href: '#projects' },
    { name: UI.nav.skills, href: '#skills' },
    { name: UI.nav.contact, href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark/90 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-6'} `}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-white tracking-tight font-display">
          Siddhnath<span className="text-primary">.dev</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
            className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
          >
            <Globe size={18} />
            <span className="text-sm font-medium uppercase">{language}</span>
          </button>

          <div className="w-px h-6 bg-white/10 mx-2"></div>

          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="#contact" className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 px-6 py-2 rounded-full text-sm font-medium transition-all text-white">
            {UI.nav.hireMe}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-white/10 animate-fade-in">
          <nav className="flex flex-col py-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-6 py-3 text-gray-300 hover:bg-white/5 hover:text-primary transition-colors block"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}

            <div className="px-6 py-3 border-t border-white/5">
              <button
                onClick={() => {
                  setLanguage(language === 'en' ? 'de' : 'en');
                  setIsOpen(false);
                }}
                className="flex items-center space-x-2 text-gray-300 hover:text-white"
              >
                <Globe size={18} />
                <span>Switch to {language === 'en' ? 'German' : 'English'}</span>
              </button>
            </div>

            <div className="flex px-6 py-4 space-x-6 border-t border-white/5 mt-2">
              <a href={PERSONAL_INFO.github} className="text-gray-400 hover:text-white">
                <Github size={24} />
              </a>
              <a href={PERSONAL_INFO.linkedin} className="text-gray-400 hover:text-white">
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${PERSONAL_INFO.email} `} className="text-gray-400 hover:text-white">
                <Mail size={24} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;