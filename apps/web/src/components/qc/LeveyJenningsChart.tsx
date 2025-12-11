'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

interface QCDataPoint {
  date: string;
  value: number;
  controlName: string;
}

interface LeveyJenningsChartProps {
  data: QCDataPoint[];
  mean?: number;
  controlName?: string;
}

export function LeveyJenningsChart({ data, mean = 100, controlName = 'Control' }: LeveyJenningsChartProps) {
  // Calculate standard deviation for reference lines
  const values = data.map(d => d.value);
  const avg = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : mean;
  const stdDev = values.length > 0 
    ? Math.sqrt(values.reduce((sq, n) => sq + Math.pow(n - avg, 2), 0) / values.length)
    : 5;

  // Create data points with index for x-axis
  const chartData = data.map((point, index) => ({
    ...point,
    index: index + 1,
  }));

  return (
    <div className="w-full h-96 p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-lg">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 mb-1">{controlName} - Levey-Jennings Chart</h3>
        <p className="text-sm text-slate-600">Mean: {avg.toFixed(2)}, SD: {stdDev.toFixed(2)}</p>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
          <XAxis 
            dataKey="index" 
            stroke="rgb(71, 85, 105)"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="rgb(71, 85, 105)"
            style={{ fontSize: '12px' }}
            domain={[Math.min(avg - 3 * stdDev, Math.min(...values)), Math.max(avg + 3 * stdDev, Math.max(...values))]}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid rgba(226, 232, 240, 1)',
              borderRadius: '6px',
            }}
            formatter={(value) => value.toFixed(2)}
            labelFormatter={(label) => `Sample #${label}`}
          />
          <Legend />
          
          {/* Reference lines */}
          <ReferenceLine 
            y={avg} 
            stroke="rgb(59, 130, 246)" 
            strokeDasharray="5 5" 
            label={{ value: 'Mean', position: 'right', fill: 'rgb(59, 130, 246)', fontSize: 12 }}
          />
          <ReferenceLine 
            y={avg + stdDev} 
            stroke="rgb(251, 191, 36)" 
            strokeDasharray="5 5" 
            label={{ value: '+1SD', position: 'right', fill: 'rgb(251, 191, 36)', fontSize: 10 }}
          />
          <ReferenceLine 
            y={avg - stdDev} 
            stroke="rgb(251, 191, 36)" 
            strokeDasharray="5 5" 
            label={{ value: '-1SD', position: 'right', fill: 'rgb(251, 191, 36)', fontSize: 10 }}
          />
          <ReferenceLine 
            y={avg + 2 * stdDev} 
            stroke="rgb(249, 115, 22)" 
            strokeDasharray="5 5" 
            label={{ value: '+2SD', position: 'right', fill: 'rgb(249, 115, 22)', fontSize: 10 }}
          />
          <ReferenceLine 
            y={avg - 2 * stdDev} 
            stroke="rgb(249, 115, 22)" 
            strokeDasharray="5 5" 
            label={{ value: '-2SD', position: 'right', fill: 'rgb(249, 115, 22)', fontSize: 10 }}
          />

          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="rgb(59, 130, 246)" 
            dot={{ fill: 'rgb(59, 130, 246)', r: 4 }}
            activeDot={{ r: 6 }}
            isAnimationActive={false}
            name={controlName}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
