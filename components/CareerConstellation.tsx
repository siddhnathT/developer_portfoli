import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAREER_TRAJECTORY } from '../constants';
import { Cpu, Code, Database, Globe, Activity, Shield, Layers } from 'lucide-react';

const CareerConstellation: React.FC = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // Icons mapping based on domain keywords
    const getIcon = (domain: string) => {
        if (domain.includes('Medical') || domain.includes('Clinical')) return <Activity size={20} />;
        if (domain.includes('AI') || domain.includes('Data')) return <Cpu size={20} />;
        if (domain.includes('Web') || domain.includes('Full-Stack')) return <Globe size={20} />;
        if (domain.includes('Blockchain') || domain.includes('Decentralized')) return <Shield size={20} />;
        if (domain.includes('Electronics')) return <Layers size={20} />;
        return <Code size={20} />;
    };

    return (
        <div className="w-full min-h-[600px] bg-dark/50 rounded-3xl p-8 border border-white/5 relative overflow-hidden flex items-center justify-center">
            {/* Background Grid Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>

            {/* Connecting Lines SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
                    </linearGradient>
                </defs>
                {/* Draw lines connecting nodes */}
                {CAREER_TRAJECTORY.map((_, index) => {
                    if (index === CAREER_TRAJECTORY.length - 1) return null;
                    // Calculate positions (responsive logic simplified for SVG)
                    // We'll use percentage based positions matching the nodes
                    const isEven = index % 2 === 0;
                    const nextIsEven = (index + 1) % 2 === 0;

                    // These positions must match the absolute positions of the nodes below
                    // We'll use a zig-zag pattern: 
                    // Index 0: 10% left
                    // Index 1: 30% left (shifted right)
                    // Index 2: 10% left
                    // etc.
                    // Or a more organic curve. Let's try a central spine with alternating sides.

                    return (
                        <motion.line
                            key={index}
                            x1="50%"
                            y1={`${15 + index * 12}%`}
                            x2="50%"
                            y2={`${15 + (index + 1) * 12}%`}
                            stroke="url(#lineGradient)"
                            strokeWidth="2"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.5, delay: index * 0.3 }}
                        />
                    );
                })}
            </svg>

            <div className="relative w-full max-w-4xl h-full flex flex-col items-center space-y-12 py-12">
                {CAREER_TRAJECTORY.map((item, index) => {
                    const isEven = index % 2 === 0;

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className={`relative w-full flex ${isEven ? 'justify-start md:justify-end md:pr-[55%]' : 'justify-end md:justify-start md:pl-[55%]'} justify-center`}
                        >
                            {/* Central Node on the spine */}
                            <div
                                className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-dark border-2 border-blue-500 z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-blue-400"
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </div>

                            {/* Content Card */}
                            <motion.div
                                whileHover={{ scale: 1.02, x: isEven ? -5 : 5 }}
                                className={`relative w-[85%] md:w-full bg-surface/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-blue-500/30 transition-colors group cursor-pointer`}
                            >
                                <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500/50 rounded-full blur-sm"
                                    style={{ [isEven ? 'right' : 'left']: '-6px' }}></div>

                                <div className="flex items-start justify-between mb-2">
                                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 mb-2">
                                        {getIcon(item.domain)}
                                    </div>
                                    <span className="text-xs font-mono text-gray-500 border border-white/10 px-2 py-1 rounded-full">
                                        {item.year}
                                    </span>
                                </div>

                                <h4 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                                    {item.stage}
                                </h4>
                                <p className="text-sm text-blue-300 mb-3 font-medium">{item.domain}</p>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {item.experience}
                                </p>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default CareerConstellation;
