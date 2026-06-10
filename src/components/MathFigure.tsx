'use client';

interface Vertex {
  id: string;
  x: number;
  y: number;
}

export interface FigureData {
  vertices: Vertex[];
  polygons?: string[][];
  lines?: string[][];
  rightAngles?: string[];
  angleLabels?: { near: string; label: string }[];
  sideLabels?: { from: string; to: string; label: string }[];
}

export default function MathFigure({ data }: { data: FigureData }) {
  const size = 220;
  const padding = 36;
  const scale = (size - padding * 2) / 100;

  const toSvg = (x: number, y: number) => ({
    x: padding + x * scale,
    y: padding + y * scale,
  });

  const getV = (id: string) => data.vertices.find(v => v.id === id);

  const cx = data.vertices.reduce((s, v) => s + v.x, 0) / (data.vertices.length || 1);
  const cy = data.vertices.reduce((s, v) => s + v.y, 0) / (data.vertices.length || 1);

  return (
    <svg width={size} height={size} className="mx-auto block bg-white rounded-lg border border-gray-100">
      {/* 다각형 */}
      {data.polygons?.map((poly, i) => {
        const pts = poly.map(id => {
          const v = getV(id);
          if (!v) return '';
          const p = toSvg(v.x, v.y);
          return `${p.x},${p.y}`;
        }).join(' ');
        return <polygon key={i} points={pts} fill="none" stroke="#333" strokeWidth="1.8" />;
      })}

      {/* 추가 선분 */}
      {data.lines?.map((ln, i) => {
        const v1 = getV(ln[0]);
        const v2 = getV(ln[1]);
        if (!v1 || !v2) return null;
        const p1 = toSvg(v1.x, v1.y);
        const p2 = toSvg(v2.x, v2.y);
        return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#555" strokeWidth="1.2" />;
      })}

      {/* 직각 표시 */}
      {data.rightAngles?.map((id, i) => {
        const v = getV(id);
        if (!v) return null;
        const p = toSvg(v.x, v.y);
        const s = 6;
        const dx = v.x < cx ? s : -s;
        const dy = v.y < cy ? s : -s;
        return (
          <g key={i}>
            <line x1={p.x + dx} y1={p.y} x2={p.x + dx} y2={p.y + dy} stroke="#333" strokeWidth="1" />
            <line x1={p.x} y1={p.y + dy} x2={p.x + dx} y2={p.y + dy} stroke="#333" strokeWidth="1" />
          </g>
        );
      })}

      {/* 꼭짓점 레이블 */}
      {data.vertices.map(v => {
        const p = toSvg(v.x, v.y);
        const dx = v.x - cx;
        const dy = v.y - cy;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const ox = (dx / len) * 14;
        const oy = (dy / len) * 14;
        return (
          <text key={v.id} x={p.x + ox} y={p.y + oy}
            textAnchor="middle" dominantBaseline="central"
            fontSize="12" fontWeight="bold" fill="#111">
            {v.id}
          </text>
        );
      })}

      {/* 변 레이블 */}
      {data.sideLabels?.map((sl, i) => {
        const v1 = getV(sl.from);
        const v2 = getV(sl.to);
        if (!v1 || !v2) return null;
        const mx = (v1.x + v2.x) / 2;
        const my = (v1.y + v2.y) / 2;
        const p = toSvg(mx, my);
        const dx = v2.x - v1.x;
        const dy = v2.y - v1.y;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const ox = (-dy / len) * 12;
        const oy = (dx / len) * 12;
        return (
          <text key={i} x={p.x + ox} y={p.y + oy}
            textAnchor="middle" dominantBaseline="central"
            fontSize="10" fill="#e53">
            {sl.label}
          </text>
        );
      })}

      {/* 각도 레이블 */}
      {data.angleLabels?.map((al, i) => {
        const v = getV(al.near);
        if (!v) return null;
        const p = toSvg(v.x, v.y);
        const dx = v.x - cx;
        const dy = v.y - cy;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const ox = (dx / len) * 22;
        const oy = (dy / len) * 22;
        return (
          <text key={i} x={p.x - ox * 0.4} y={p.y - oy * 0.4}
            textAnchor="middle" dominantBaseline="central"
            fontSize="9" fill="#2563eb" fontStyle="italic">
            {al.label}
          </text>
        );
      })}
    </svg>
  );
}
