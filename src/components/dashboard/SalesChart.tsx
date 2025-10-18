import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SalesChartDataPoint } from '../../types';

interface SalesChartProps {
    data: SalesChartDataPoint[];
}

const useIsDarkMode = () => {
    const [isDarkMode, setIsDarkMode] = useState(
        () => document.documentElement.classList.contains('dark')
    );

    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsDarkMode(document.documentElement.classList.contains('dark'));
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });

        return () => observer.disconnect();
    }, []);

    return isDarkMode;
};


const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="p-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</p>
                <p className="text-sm text-primary mt-1">
                    {`Sales: $${payload[0].value.toLocaleString()}`}
                </p>
            </div>
        );
    }
    return null;
};

export const SalesChart: React.FC<SalesChartProps> = ({ data }) => {
    const isDarkMode = useIsDarkMode();
    
    const gridColor = isDarkMode ? '#334155' : '#e2e8f0'; // slate-700 : slate-200
    const textColor = isDarkMode ? '#94a3b8' : '#64748b'; // slate-400 : slate-500

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis 
                        dataKey="name" 
                        stroke={textColor}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis 
                        stroke={textColor}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `$${(value as number) / 1000}k`}
                    />
                    <Tooltip 
                        content={<CustomTooltip />} 
                        cursor={{ fill: 'rgba(155, 93, 224, 0.1)' }}
                    />
                    <Legend wrapperStyle={{fontSize: "12px", color: textColor}}/>
                    <Bar dataKey="Sales" fill="#4E56C0" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};