import React from 'react';
import { getData } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import CountUp from './CountUp';

const Stats: React.FC = () => {
  const { language } = useLanguage();
  const data = getData(language);
  const { STATS } = data;

  return (
    <section className="py-10 bg-dark border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, index) => {
            // Parse value to separate number and suffix (e.g., "15+" -> 15 and "+")
            const match = stat.value.match(/^(\d+)(.*)$/);
            const value = match ? parseInt(match[1], 10) : 0;
            const suffix = match ? match[2] : "";

            return (
              <div key={index} className="text-center group">
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 font-display group-hover:text-primary transition-colors flex justify-center items-center">
                  <CountUp to={value} suffix={suffix} duration={0.8} />
                </h3>
                <p className="text-gray-400 text-sm uppercase tracking-wider font-medium">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;