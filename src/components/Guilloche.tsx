import React, { useMemo } from "react";

/*
  Guilloche line work, generated the way a rose engine cuts it:
  many concentric rings, each modulated by an interfering wave,
  so the overlap reads as the moiré of an engraved note.
*/

const fmt = (n: number) => n.toFixed(1);

function ringPath(
  cx: number,
  cy: number,
  base: number,
  amp: number,
  lobes: number,
  phase: number,
  amp2: number,
  lobes2: number,
  steps = 540,
) {
  let d = "";
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * Math.PI * 2;
    const r =
      base + amp * Math.sin(lobes * t + phase) + amp2 * Math.cos(lobes2 * t - phase * 1.7);
    const x = cx + r * Math.cos(t);
    const y = cy + r * Math.sin(t);
    d += `${s === 0 ? "M" : "L"}${fmt(x)} ${fmt(y)}`;
  }
  return d + "Z";
}

interface RosetteProps {
  size?: number;
  rings?: number;
  lobes?: number;
  className?: string;
  draw?: boolean;
  style?: React.CSSProperties;
}

export const GuillocheRosette: React.FC<RosetteProps> = ({
  size = 600,
  rings = 30,
  lobes = 12,
  className = "",
  draw = false,
  style,
}) => {
  const paths = useMemo(() => {
    const c = size / 2;
    const out: string[] = [];
    const inner = size * 0.12;
    const outer = size * 0.46;
    for (let i = 0; i < rings; i++) {
      const k = i / (rings - 1);
      const base = inner + (outer - inner) * k;
      const amp = size * (0.018 + 0.03 * Math.sin(Math.PI * k));
      out.push(
        ringPath(c, c, base, amp, lobes, i * 0.21, size * 0.008, lobes * 2 + 1),
      );
    }
    return out;
  }, [size, rings, lobes]);

  return (
    <svg
      className={`guilloche ${draw ? "guilloche--draw" : ""} ${className}`}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
    </svg>
  );
};

interface BandProps {
  width?: number;
  height?: number;
  lines?: number;
  className?: string;
  draw?: boolean;
}

/* Two families of sine lines crossing: the border field of a note */
export const GuillocheBand: React.FC<BandProps> = ({
  width = 1200,
  height = 120,
  lines = 14,
  className = "",
  draw = false,
}) => {
  const paths = useMemo(() => {
    const out: string[] = [];
    const steps = 240;
    for (let fam = 0; fam < 2; fam++) {
      for (let i = 0; i < lines; i++) {
        const k = i / (lines - 1);
        const amp = height * 0.36;
        const wl = width / 9;
        const ph = (fam === 0 ? 1 : -1) * k * Math.PI * 0.9;
        let d = "";
        for (let s = 0; s <= steps; s++) {
          const x = (s / steps) * width;
          const y =
            height / 2 +
            amp * Math.sin((x / wl) * Math.PI * 2 + ph) * (0.35 + 0.65 * k) * (fam ? 1 : -1);
          d += `${s === 0 ? "M" : "L"}${fmt(x)} ${fmt(y)}`;
        }
        out.push(d);
      }
    }
    return out;
  }, [width, height, lines]);

  return (
    <svg
      className={`guilloche ${draw ? "guilloche--draw" : ""} ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
    </svg>
  );
};
