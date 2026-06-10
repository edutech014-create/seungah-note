'use client';

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  ReferenceLine, ResponsiveContainer, Dot
} from 'recharts';

interface GraphLine {
  slope: number;
  intercept: number;
  color?: string;
  label?: string;
}

interface GraphPoint {
  x: number;
  y: number;
  label?: string;
}

export interface GraphData {
  xRange: [number, number];
  yRange: [number, number];
  lines: GraphLine[];
  points?: GraphPoint[];
}

export default function MathGraph({ data }: { data: GraphData }) {
  const [xMin, xMax] = data.xRange;
  const [yMin, yMax] = data.yRange;
  const steps = 60;
  const step = (xMax - xMin) / steps;

  const chartData = Array.from({ length: steps + 1 }, (_, i) => {
    const x = xMin + i * step;
    const point: Record<string, number> = { x: Math.round(x * 100) / 100 };
    data.lines.forEach((ln, idx) => {
      const y = ln.slope * x + ln.intercept;
      if (y >= yMin - 0.5 && y <= yMax + 0.5) {
        point[`l${idx}`] = Math.round(y * 100) / 100;
      }
    });
    return point;
  });

  const colors = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c'];

  return (
    <div className="w-full my-2" style={{ height: 200 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="x" type="number" domain={[xMin, xMax]} tickCount={7} stroke="#6b7280" fontSize={10} />
          <YAxis type="number" domain={[yMin, yMax]} tickCount={7} stroke="#6b7280" fontSize={10} />
          <ReferenceLine x={0} stroke="#374151" strokeWidth={1.5} />
          <ReferenceLine y={0} stroke="#374151" strokeWidth={1.5} />
          {data.lines.map((ln, idx) => (
            <Line key={idx} type="linear" dataKey={`l${idx}`}
              stroke={ln.color || colors[idx % colors.length]}
              strokeWidth={2} dot={false} connectNulls={false}
              name={ln.label || `y=${ln.slope}x+${ln.intercept}`}
            />
          ))}
          {data.points?.map((pt, i) => (
            <ReferenceLine key={i} x={pt.x} stroke="transparent"
              label={{ value: pt.label || '', position: 'top', fontSize: 10 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
