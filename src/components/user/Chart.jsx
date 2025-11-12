import React from 'react';
import '../../styles/user.css';

const Chart = ({ data }) => {
  if (!data || data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.weight));
  
  return (
    <div className="chart-container">
      <div className="chart-bars">
        {data.map((item, index) => (
          <div key={index} style={{ flex: 1, textAlign: 'center' }}>
            <div 
              className="chart-bar" 
              style={{ height: `${(item.weight / maxValue) * 100}%` }}
              title={`${item.month}: ${item.weight}kg`}
            />
            <div className="chart-label">{item.month}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chart;