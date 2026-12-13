export interface RadarAxisPoint {
  code: string;
  label: string;
  value: number; // 0 - 100
}

interface RadarChartProps {
  data: RadarAxisPoint[];
  size?: number;
}

export function RadarChart({ data, size = 280 }: RadarChartProps) {
  const center = size / 2;
  const maxRadius = size * 0.34;
  const count = data.length;
  const rings = [25, 50, 75, 100];

  const getPoint = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (pct / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const polygonPoints = data
    .map((item, i) => {
      const pt = getPoint(i, Math.max(8, item.value));
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="flex items-center justify-center w-full py-2">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible select-none"
        role="img"
        aria-label="8-Axis FISI Skill Mastery Radar"
      >
        {/* Concentric grid octagons */}
        {rings.map((ring) => {
          const pts = data
            .map((_, i) => {
              const p = getPoint(i, ring);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={ring}
              points={pts}
              fill="none"
              className={
                ring === 100
                  ? 'stroke-slate-300 dark:stroke-white/[0.15]'
                  : 'stroke-slate-200 dark:stroke-white/[0.08]'
              }
              strokeWidth={ring === 100 ? 1.1 : 0.8}
            />
          );
        })}

        {/* Axis spokes */}
        {data.map((item, i) => {
          const outer = getPoint(i, 100);
          const labelPt = getPoint(i, 126);
          return (
            <g key={item.code}>
              <line
                x1={center}
                y1={center}
                x2={outer.x}
                y2={outer.y}
                className="stroke-slate-200 dark:stroke-white/[0.08]"
                strokeWidth="0.9"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-800 dark:fill-slate-200 text-[10px] font-display font-bold"
              >
                {item.code}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 12}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-500 dark:fill-slate-400 text-[9px] font-sans"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        {/* Mastery area polygon */}
        <polygon
          points={polygonPoints}
          fill="var(--accent-soft)"
          stroke="var(--accent-primary)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Vertex dots */}
        {data.map((item, i) => {
          const pt = getPoint(i, Math.max(8, item.value));
          return (
            <circle
              key={`dot_${item.code}`}
              cx={pt.x}
              cy={pt.y}
              r={3.4}
              fill="var(--accent-primary)"
              className="stroke-white dark:stroke-[#1C2233]"
              strokeWidth="1.8"
            >
              <title>{`${item.code} ${item.label}: ${item.value}%`}</title>
            </circle>
          );
        })}
      </svg>
    </div>
  );
}
