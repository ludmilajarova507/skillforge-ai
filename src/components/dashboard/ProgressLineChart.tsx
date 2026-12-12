interface Point {
  label: string;
  score: number;
}

export function ProgressLineChart({ points }: { points: Point[] }) {
  const width = 560;
  const height = 210;
  const padX = 36;
  const padY = 24;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const coords = points.map((p, idx) => {
    const x =
      points.length > 1
        ? padX + (idx / (points.length - 1)) * innerW
        : padX + innerW / 2;
    const y = padY + ((100 - Math.max(0, Math.min(100, p.score))) / 100) * innerH;
    return { ...p, x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(" ");

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[320px]"
        role="img"
        aria-label="График динамики баллов"
      >
        {[25, 50, 75, 100].map((tick) => {
          const y = padY + ((100 - tick) / 100) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="var(--border-default)"
                strokeDasharray="3 3"
              />
              <text
                x={8}
                y={y + 4}
                fill="var(--text-muted)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <polyline
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />

        {coords.map((c) => (
          <g key={c.label}>
            <circle
              cx={c.x}
              cy={c.y}
              r="4.5"
              fill="var(--bg-surface)"
              stroke="var(--accent-primary)"
              strokeWidth="2.5"
            />
            <text
              x={c.x}
              y={height - 4}
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {c.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
