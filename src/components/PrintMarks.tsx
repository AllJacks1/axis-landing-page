import React from "react";
import { GuillocheRosette } from "./Guilloche";

/*
  Security-print marks shared by the voucher, the certificate and the hero:
  fixed figure slots with ghost cells, microtext border strips, and the gold seal.
*/

/**
 * A figure printed into fixed slots: every digit sits in an equal-width cell
 * over a ghost "8", and unused leading positions show as empty ghost cells,
 * so figures register in columns and never reflow.
 */
export const FigureSlot: React.FC<{ value: string; slots?: number; className?: string }> = ({
  value,
  slots = 0,
  className = "",
}) => {
  const digits = (value.match(/\d/g) || []).length;
  const pad = Math.max(0, slots - digits);
  return (
    <span className={`slot ${className}`}>
      <span className="visually-hidden">{value}</span>
      {Array.from({ length: pad }, (_, i) => (
        <span key={`p${i}`} className="slot__cell" aria-hidden="true">
          <span className="slot__ghost">8</span>
        </span>
      ))}
      {[...value].map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="slot__cell" aria-hidden="true">
            <span className="slot__ghost">8</span>
            <span className="slot__digit">{ch}</span>
          </span>
        ) : (
          <span key={i} className="slot__mark" aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
};

/** A strip of repeating microtext, as on the border of a note. Decorative. */
export const Microtext: React.FC<{ text: string; className?: string }> = ({ text, className = "" }) => (
  <span className={`microtext ${className}`} aria-hidden="true">
    {Array.from({ length: 14 }, () => `${text} · `).join("")}
  </span>
);

/** One small rosette seal in the aged-gold tone. One per document. */
export const GoldSeal: React.FC<{ className?: string }> = ({ className = "" }) => (
  <GuillocheRosette className={`seal ${className}`} size={120} rings={12} lobes={9} />
);
