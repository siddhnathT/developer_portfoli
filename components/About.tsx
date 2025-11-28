import React from 'react';
import { getData } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { language } = useLanguage();
  const data = getData(language);
  const { PERSONAL_INFO, UI } = data;

  return (
    <section id="about" className="py-20 bg-dark/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image/Visual Side */}
          <div className="md:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-20"></div>
              <img
                src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80"
                alt="Profile"
                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl"></div>
          </div>

          {/* Content Side */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
              {UI.sectionTitles.about} <span className="text-primary">.</span>
            </h2>

            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p className="text-lg text-gray-300">
                {PERSONAL_INFO.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {PERSONAL_INFO.highlights.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
