import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { getData } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import TypewriterEffect from './TypewriterEffect';
import FloatingCode from './FloatingCode';

const Hero: React.FC = () => {
  const { language } = useLanguage();
  const data = getData(language);
  const { PERSONAL_INFO, UI } = data;

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[10%] w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 backdrop-blur-sm z-0"
      />
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 left-[5%] w-24 h-24 rounded-full bg-gradient-to-tr from-primary/10 to-blue-400/10 border border-white/5 backdrop-blur-md z-0"
      />
      <motion.div
        animate={{ x: [0, 40, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-1/3 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl z-0"
      />

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 text-center md:text-left z-10 flex flex-col items-center md:items-start"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
              <span className="text-primary font-medium">{UI.hero.openToWork}</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-display">
              {UI.hero.greeting} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-purple-400 animate-gradient-x bg-[length:200%_auto]">{PERSONAL_INFO.name}</span>
            </h1>

            <div className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl leading-relaxed h-8 flex items-center justify-center md:justify-start">
              <span className="mr-2">I am a</span>
              <TypewriterEffect
                words={PERSONAL_INFO.roles}
                className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_15px_rgba(147,51,234,0.5)]"
              />
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="group bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
              >
                {UI.hero.viewWork}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2 hover:-translate-y-1"
              >
                Download CV
                <Download size={18} />
              </a>
            </div>

            <div className="mt-12 flex justify-center md:justify-start gap-6">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <Github size={24} />
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 flex justify-center relative"
          >
            {/* Floating Code Snippets */}
            <FloatingCode
              code="while(alive) {\n  learn();\n}"
              className="top-10 left-0 md:-left-10 z-20 hidden md:block"
              delay={0}
            />
            <FloatingCode
              code="const ai = new Future()"
              className="bottom-20 right-0 md:right-0 z-20 hidden md:block"
              delay={1.5}
            />

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <img
                src="/hero-character.png?v=4"
                alt="3D Character"
                className="w-full max-w-[400px] object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Glow effect behind the image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/30 rounded-full blur-[100px] -z-10"></div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;