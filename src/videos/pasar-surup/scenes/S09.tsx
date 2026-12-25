import React from "react";
import { random } from "remotion";
import { Par, RED, Stage, ramp, useShot } from "../kit";

export const S09: React.FC = () => {
  const { t, dur, line } = useShot(); const n = 11; const l = line(1);
  const Foot: React.FC<{ y: number; i: number }> = ({ y, i }) => <g transform={`translate(${122 + (i % 2) * 30} ${y}) rotate(${i % 2 ? 7 : -5})`}><path d="M-9 -16 Q0 -28 9 -16 Q11 0 6 12 H-6 Q-11 0 -9 -16Z M-6 16 H6 Q8 30 0 33 Q-8 30 -6 16Z" fill="#2c1d13" /><path d="M-6 -14 H6 M-7 -8 H7 M-6 -2 H6 M-5 4 H5 M-4 22 H4" stroke="#5a412c" strokeWidth="1.6" /><path d="M-9 -16 Q0 -28 9 -16" stroke="#9b7a55" fill="none" strokeWidth="1.5" /></g>;
  return (
    <Stage mood="fog" from={[135, 330, 1.12]} to={[137, 130, 1.22]} ease={(x) => Math.min(1, x * 1.35)}>
      <Par><rect x={-200} y={-500} width={670} height={1300} fill="#765a3f" />
        {Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={random("m" + i) * 330 - 30} cy={random("n" + i) * 900 - 360} rx={10 + random("o" + i) * 34} ry={4 + random("p" + i) * 9} fill={i % 3 ? "#5f4630" : "#8c6d4e"} opacity=".7" />)}
        {Array.from({ length: 6 }, (_, i) => <g key={i}><ellipse cx={30 + random("q" + i) * 220} cy={-200 + i * 120} rx={30} ry={9} fill="#9fb0b3" opacity=".55" /><ellipse cx={34 + random("q" + i) * 220} cy={-202 + i * 120} rx={16} ry={3} fill="#e4ecec" opacity=".5" /></g>)}
        {Array.from({ length: n }, (_, i) => <Foot key={i} i={i} y={440 - i * 62} />)}
        {t > l.b - 1.2 && t < dur && <path d="M94 -8 Q90 -70 138 -74 Q188 -72 184 0 Q182 66 136 68 Q92 64 94 -8" transform="translate(0 130)" fill="none" stroke={RED} strokeWidth="4" strokeLinecap="round" strokeDasharray="460" strokeDashoffset={ramp(t, l.b - 1.2, l.b - 0.3, 460, 0)} />}
      </Par>
      <Par d={1.4}><g opacity={ramp(t, 2.6, 4, 1, 0)}><g filter="url(#cut)">{[72, 196].map((x, i) => <g key={x} transform={`translate(${x} ${432 + i * 6}) rotate(${i ? 5 : -5})`}><path d="M-20 120 L-21 26 Q-21 -8 0 -8 Q21 -8 21 26 L20 120Z" fill="#33261d" /><path d="M-15 24 Q0 4 15 24" stroke="#0006" strokeWidth="2" fill="none" /><path d="M-9 34 L9 40 M9 34 L-9 40 M-9 46 L9 52 M9 46 L-9 52" stroke="#d1b98a" strokeWidth="2" /><path d="M-25 62 Q0 54 25 62 L29 170 H-29Z" fill="#54463a" /></g>)}</g></g></Par>
    </Stage>
  );
};
