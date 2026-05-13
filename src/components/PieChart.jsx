import React from 'react';

const PieChart = ({ numerator, denominator }) => {
  const slices = [];
  
  if (denominator <= 0) {
    return <div className="pie-chart-placeholder">분모는 0보다 커야 해요!</div>;
  }
  if (numerator < 0) {
    return <div className="pie-chart-placeholder">분자는 0 이상이어야 해요!</div>;
  }
  if (numerator > denominator) {
     return <div className="pie-chart-placeholder">분자가 분모보다 클 수 없어요! (진분수를 입력해주세요)</div>;
  }

  const cx = 50;
  const cy = 50;
  const r = 40;

  for (let i = 0; i < denominator; i++) {
    const startAngle = (i / denominator) * 360;
    const endAngle = ((i + 1) / denominator) * 360;

    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (endAngle - 90) * (Math.PI / 180);

    const x1 = cx + r * Math.cos(startRad);
    const y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad);
    const y2 = cy + r * Math.sin(endRad);

    let pathData;
    if (denominator === 1) {
      pathData = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r}`;
    } else {
      const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
      pathData = `
        M ${cx} ${cy}
        L ${x1} ${y1}
        A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2}
        Z
      `;
    }

    const isColored = i < numerator;
    slices.push(
      <path
        key={i}
        d={pathData}
        fill={isColored ? '#FF9A9E' : '#f0f0f0'}
        stroke="#ffffff"
        strokeWidth="1.5"
      />
    );
  }

  return (
    <svg viewBox="0 0 100 100" className="pie-chart">
      {/* Outer shadow/border effect */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ddd" strokeWidth="2" />
      {slices}
    </svg>
  );
};

export default PieChart;
