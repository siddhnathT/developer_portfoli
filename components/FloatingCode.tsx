import React from 'react';
import { motion } from 'framer-motion';

interface FloatingCodeProps {
    code: string;
    className?: string;
    delay?: number;
}

const FloatingCode: React.FC<FloatingCodeProps> = ({ code, className = "", delay = 0 }) => {
    return (
        <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
            className={`absolute z-0 bg-[#0f172a]/80 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-xl ${className}`}
        >
            {/* Window Controls */}
            <div className="flex gap-1.5 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
            </div>

            {/* Code Content */}
            <div className="font-mono text-sm text-gray-300 whitespace-pre">
                {code.split('\n').map((line, i) => (
                    <div key={i}>
                        {line.split(/(\s+|[(){};=])/).map((token, j) => {
                            if (['while', 'const', 'new', 'return', 'if', 'else'].includes(token)) {
                                return <span key={j} className="text-purple-400">{token}</span>;
                            }
                            if (['alive', 'ai'].includes(token)) {
                                return <span key={j} className="text-blue-300">{token}</span>;
                            }
                            if (['learn'].includes(token)) {
                                return <span key={j} className="text-blue-400">{token}</span>;
                            }
                            if (['Future'].includes(token)) {
                                return <span key={j} className="text-yellow-300">{token}</span>;
                            }
                            return <span key={j} className="text-gray-100">{token}</span>;
                        })}
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default FloatingCode;
