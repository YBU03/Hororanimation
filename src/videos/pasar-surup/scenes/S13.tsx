import React from "react";
import { Easing, random } from "remotion";
import { Damar, Ground, Hills, Par, Sky, Stage, Stone, Wall, osc, ramp, useShot } from "../kit";

export const S13: React.FC = () => {
  const { t, q } = useShot(); const h = 0.75; const k = t < h ? ramp(t, 0.35, h - 0.08, 0, 34) : ramp(t, h - 0.08, h, 34, -78, Easing.out(Easing.quad)); const hit = t > h; const tt = Math.max(0, t - h);
  return (
    <Stage mood="fog" from={[135, 262, 1.06]} to={[132, 262, 1.1]} shake={hit ? Math.max(0, 9 - tt * 9) : 0}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" y={290} /><Par d={0.85}><Ground m="fog" y={350} /></Par>
      <Par><Wall x0={186} x1={340} y={438} rows={hit ? 2 : 6} seed="h" />
        <Damar x={98} y={446} s={1.12} pack="#8a5230" mouth={hit ? "smile" : "flat"} brow={hit ? "up" : "mad"} eyes={hit && t > 1.4 ? "happy" : "open"} look={[3, 1]} lean={hit ? -11 : ramp(t, 0.2, 0.6, 0, 6)} rl={[k, hit ? 6 : -ramp(t, 0.35, 0.7, 0, 50)]} la={[40 + osc(q, 1, 4), -30]} ra={[-62, -40]} />
        {hit && Array.from({ length: 17 }, (_, i) => { const vx = 24 + random("vx" + i) * 120, vy = -90 - random("vy" + i) * 190; const g = 330; const x = 176 + random("sx" + i) * 70 + vx * tt; const y0 = 350 + random("sy" + i) * 60; const y = Math.min(446 + random("fl" + i) * 20, y0 + vy * tt + (g * tt * tt) / 1.4); return <Stone key={i} seed={"fly" + i} x={x} y={y} w={22 + random("w" + i) * 14} h={16 + random("hh" + i) * 7} r={y > 445 ? i * 40 : tt * 300 * (random("ro" + i) - 0.3)} />; })}
        {hit && tt < 0.25 && <path d="M160 356 l-20 -14 M168 344 l-8 -24 M156 372 l-24 4 M184 340 l6 -26" stroke="#fff6dc" strokeWidth="5" strokeLinecap="round" />}
        {hit && <g filter="url(#blur)" opacity={Math.max(0, 0.8 - tt * 0.4)}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={190 + i * 26} cy={430 - tt * 14} rx={30 + tt * 20} ry={16 + tt * 10} fill="#d5cbb6" />)}</g>}</Par>
    </Stage>
  );
};
