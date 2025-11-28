import React from 'react';
import { getData } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Education: React.FC = () => {
  const { language } = useLanguage();
  const data = getData(language);
  const { EDUCATION, UI } = data;

  return (
    <section className="py-20 bg-dark/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center font-display">
          {UI.sectionTitles.education} <span className="text-primary">.</span>
        </h2>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-12 relative z-10">
            {EDUCATION.map((edu, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-white/10 hover:border-primary/50 transition-colors duration-300 group">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-dark border-2 border-gray-600 group-hover:border-primary group-hover:scale-125 transition-all"></div>

                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <h3 className="text-xl md:text-2xl font-bold text-white font-display">{edu.degree}</h3>
                  <span className="text-primary font-bold text-sm bg-primary/10 px-4 py-1.5 rounded-full w-fit mt-3 md:mt-0 whitespace-nowrap border border-primary/20">
                    {edu.year}
                  </span>
                </div>

                <p className="text-lg text-gray-300 mb-3 font-light">{edu.institution}</p>
                {edu.description && <p className="text-gray-400 text-sm max-w-3xl leading-relaxed">{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
