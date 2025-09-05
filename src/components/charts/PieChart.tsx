import React from 'react';

interface PieChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
  className?: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, size = 200, className = '' }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  if (total === 0) return null;

  let cumulativePercentage = 0;
  const radius = size / 2 - 20;
  const center = size / 2;

  return (
    <div className={`${className}`}>
      <div className="flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          {data.map((item, index) => {
            const percentage = item.value / total;
            const strokeDasharray = `${percentage * 2 * Math.PI * radius} ${2 * Math.PI * radius}`;
            const strokeDashoffset = -cumulativePercentage * 2 * Math.PI * radius;
            
            cumulativePercentage += percentage;
            
            return (
              <circle
                key={index}
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke={item.color}
                strokeWidth="20"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            );
          })}
        </svg>
      </div>
      
      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {item.label}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {Math.round((item.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChart;