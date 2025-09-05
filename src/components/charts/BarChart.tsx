import React from 'react';

interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  className?: string;
}

const BarChart: React.FC<BarChartProps> = ({ 
  data, 
  height = 200, 
  color = '#3B82F6',
  className = '' 
}) => {
  if (data.length === 0) return null;

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className={`${className}`}>
      <div className="flex items-end justify-between space-x-2" style={{ height }}>
        {data.map((item, index) => {
          const barHeight = maxValue === 0 ? 0 : (item.value / maxValue) * (height - 40);
          
          return (
            <div key={index} className="flex flex-col items-center flex-1 group">
              <div className="relative flex-1 flex items-end justify-center w-full">
                <div
                  className="w-full max-w-8 rounded-t transition-all duration-300 hover:opacity-80 cursor-pointer"
                  style={{ 
                    height: barHeight,
                    backgroundColor: color,
                    minHeight: item.value > 0 ? '4px' : '0px'
                  }}
                />
                <div className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs py-1 px-2 rounded">
                  {item.value}
                </div>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BarChart;