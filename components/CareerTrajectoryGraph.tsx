import React from 'react';
import {
    ComposedChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    ReferenceLine
} from 'recharts';
import { Brain, Shield, BarChart3, Briefcase, GraduationCap } from 'lucide-react';
import { CareerTrajectoryItem } from '../types';

interface CareerTrajectoryGraphProps {
    data: CareerTrajectoryItem[];
}

const iconMap: { [key: string]: any } = {
    "Briefcase": Briefcase,
    "BarChart3": BarChart3,
    "Shield": Shield,
    "Brain": Brain,
    "GraduationCap": GraduationCap
};

const CareerTrajectoryGraph: React.FC<CareerTrajectoryGraphProps> = ({ data }) => {
    // Process data for Recharts
    // We want a continuous line, so we'll map dates to timestamps
    const chartData = data.map(point => ({
        ...point,
        dateTimestamp: new Date(point.date).getTime(),
        endTimestamp: new Date(point.end).getTime(),
    }));

    // Sort by date
    chartData.sort((a, b) => a.dateTimestamp - b.dateTimestamp);

    const formatXAxis = (tickItem: number) => {
        const date = new Date(tickItem);
        return date.getFullYear().toString();
    };

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            const Icon = iconMap[data.icon] || Briefcase;
            return (
                <div className="bg-[#0e1117]/90 border border-cyan-500/30 p-4 rounded-xl shadow-[0_0_15px_rgba(0,242,255,0.2)] backdrop-blur-md max-w-xs">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                            <Icon size={16} className="text-cyan-400" />
                        </div>
                        <span className="text-cyan-400 font-bold text-xs">{data.date}</span>
                    </div>
                    <p className="text-white font-display font-bold text-lg leading-tight mb-1">{data.institution}</p>
                    <p className="text-gray-300 text-sm font-medium">{data.role}</p>
                    <p className="text-gray-400 text-xs mt-2 italic border-t border-white/10 pt-2">{data.description}</p>
                </div>
            );
        }
        return null;
    };

    const CustomDot = (props: any) => {
        const { cx, cy, payload } = props;
        const Icon = iconMap[payload.icon] || Briefcase;

        // Don't render dot if coordinates are invalid
        if (!cx || !cy) return null;

        return (
            <foreignObject x={cx - 12} y={cy - 12} width={24} height={24}>
                <div className="w-6 h-6 rounded-full bg-[#0e1117] border-2 border-cyan-500 flex items-center justify-center shadow-[0_0_10px_rgba(0,242,255,0.5)] hover:scale-125 transition-transform duration-300">
                    <Icon size={12} className="text-cyan-400" />
                </div>
            </foreignObject>
        );
    };

    return (
        <div className="w-full h-[500px] bg-[#0e1117] rounded-3xl p-4 md:p-8 border border-white/5 relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.05),transparent_70%)] pointer-events-none" />

            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                    data={chartData}
                    margin={{ top: 100, right: 30, bottom: 20, left: 20 }}
                >
                    <defs>
                        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#00f2ff" />
                            <stop offset="100%" stopColor="#bd00ff" />
                        </linearGradient>
                        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#00f2ff" stopOpacity={0.1} />
                            <stop offset="100%" stopColor="#bd00ff" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />

                    <XAxis
                        dataKey="dateTimestamp"
                        type="number"
                        domain={['dataMin - 5000000000', 'dataMax + 5000000000']} // Add some padding
                        tickFormatter={formatXAxis}
                        stroke="rgba(255,255,255,0.3)"
                        tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                        scale="time"
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        hide={true}
                        domain={[0, 5]}
                    />

                    <Tooltip
                        content={<CustomTooltip />}
                        cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '5 5' }}
                    />

                    <Area
                        type="monotone"
                        dataKey="level"
                        stroke="none"
                        fill="url(#areaGradient)"
                    />

                    <Line
                        type="monotone"
                        dataKey="level"
                        stroke="url(#lineGradient)"
                        strokeWidth={4}
                        dot={<CustomDot />}
                        activeDot={{ r: 8, fill: '#00f2ff', stroke: 'white', strokeWidth: 2 }}
                        animationDuration={2000}
                        style={{ filter: 'drop-shadow(0 0 8px rgba(0, 242, 255, 0.3))' }}
                    />

                    {/* Today Marker */}
                    <ReferenceLine x={new Date().getTime()} stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />

                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CareerTrajectoryGraph;
