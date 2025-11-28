import React from 'react';
import { Layers, ArrowRight, ExternalLink } from 'lucide-react';
import { getData } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const { language } = useLanguage();
  const data = getData(language);
  const { PROJECTS, UI } = data;

  return (
    <section id="projects" className="py-20 bg-dark/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center font-display">
          {UI.sectionTitles.projects} <span className="text-primary">.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <SpotlightCard className="group h-full bg-surface border border-white/5 rounded-2xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5">
                <div className="p-6 h-full flex flex-col relative z-10">

                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white font-display mb-2">{project.title}</h3>
                      <p className="text-gray-400 text-sm font-light leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    {project.metric && (
                      <div className="flex-shrink-0 inline-flex items-center px-3 py-1.5 rounded-lg bg-green-900/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap shadow-[0_0_10px_rgba(74,222,128,0.1)]">
                        <span className="mr-1.5 animate-pulse">⚡</span> {project.metric}
                      </div>
                    )}
                  </div>

                  {/* Architecture Flow Diagram */}
                  <div className="mt-auto bg-dark/60 rounded-xl p-6 border border-white/5 relative overflow-hidden group-hover:border-white/10 transition-colors">
                    <div className="flex items-center mb-4">
                      <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest flex items-center">
                        <Layers size={12} className="mr-2" />
                        Architecture Flow
                      </span>
                    </div>

                    {project.architectureFlow && (
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-4 gap-x-2 text-xs text-gray-300 font-mono relative z-10">
                        {project.architectureFlow.map((step, index) => (
                          <div key={index} className="flex items-center">
                            <div className="px-3 py-2 rounded-lg bg-surface border border-white/10 shadow-lg group-hover:border-blue-500/20 group-hover:text-blue-100 transition-all duration-300 whitespace-nowrap">
                              {step}
                            </div>
                            {index < project.architectureFlow!.length - 1 && (
                              <div className="mx-1 text-gray-600">
                                <ArrowRight size={14} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Decorative grid inside architecture box */}
                    <div className="absolute inset-0 bg-grid opacity-[0.03] pointer-events-none"></div>
                  </div>

                  {/* Footer Tags */}
                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5 group-hover:border-purple-500/20 group-hover:text-purple-200 transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a href={project.link} className="flex items-center text-gray-500 hover:text-white text-xs transition-colors opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 duration-300">
                      Internal Project <ExternalLink size={10} className="ml-1" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
