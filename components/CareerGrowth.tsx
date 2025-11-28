import React from 'react';
import CareerTrajectoryGraph from './CareerTrajectoryGraph';
import { getData } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const CareerGrowth: React.FC = () => {
  const { language } = useLanguage();
  const data = getData(language);
  const { CAREER_TRAJECTORY, UI } = data;

  return (
    <section className="py-20 bg-dark/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center font-display">
          {UI.sectionTitles.careerGrowth} <span className="text-primary">.</span>
        </h2>

        <div className="max-w-5xl mx-auto">
          <CareerTrajectoryGraph data={CAREER_TRAJECTORY} />
        </div>
      </div>
    </section>
  );
};

export default CareerGrowth;
