import { useMemo } from 'react';
import type { FC } from 'react';

interface SparklineSVGProps {
  data: number[];
  color: string;
  width?: number;
  height?: number;
}

export const SparklineSVG: FC<SparklineSVGProps> = ({
  data,
  color,
  width = 80,
  height = 28,
}) => {
  const { pathD, lastPoint, strokeLength } = useMemo(() => {
    if (!data.length) return { pathD: '', lastPoint: { x: 4, y: height / 2 }, strokeLength: 0 };
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max === min ? 1 : max - min;
    const pad = 4;
    const w = width - pad * 2;
    const h = height - pad * 2;
    const stepX = data.length > 1 ? w / (data.length - 1) : 0;
    const coords = data.map((v, i) => {
      const x = pad + i * stepX;
      const y = pad + h - ((v - min) / range) * h;
      return { x, y };
    });
    const pathD = coords.length
      ? `M ${coords.map((c) => `${c.x},${c.y}`).join(' L ')}`
      : '';
    const last = coords[coords.length - 1]!;
    let len = 0;
    for (let i = 1; i < coords.length; i++) {
      len += Math.hypot(coords[i]!.x - coords[i - 1]!.x, coords[i]!.y - coords[i - 1]!.y);
    }
    return {
      pathD,
      lastPoint: { x: last.x, y: last.y },
      strokeLength: len,
    };
  }, [data, width, height]);

  if (!data.length) return null;

  return (
    <svg
      width={width}
      height={height}
      style={{ display: 'block', overflow: 'visible' }}
      aria-hidden
    >
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={strokeLength}
        strokeDashoffset={strokeLength}
        style={{
          animation: 'sparklineDraw 600ms ease forwards',
        }}
      />
      <circle
        r={2.5}
        cx={lastPoint.x}
        cy={lastPoint.y}
        fill={color}
        style={{
          animation: 'sparklineCircle 600ms ease 400ms forwards',
          opacity: 0,
        }}
      />
      <style>{`
        @keyframes sparklineDraw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes sparklineCircle {
          to { opacity: 1; }
        }
      `}</style>
    </svg>
  );
};
