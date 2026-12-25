import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, PUCAT, Pocong, Pojok } from "../../warung-alas-1/tokoh";
import { AYU, Ayu, Kunti } from "../../warung-alas-2/tokoh";

export const S18: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.12, c = line(2).a - 0.12;
  if (t < b) return (
    <Panggung amb="#12152a" bloom={0.32} from={[135, 240, 1.1]} to={[135, 234, 1.2]} sinar={[{ x: 135, y: 220, r: 210, c: PUCAT, i: 0.8 }, { x: 10, y: 380, r: 170, c: BOHLAM, i: 0.6 }]}><Par d={0.6}><Pojok /></Par><Par><Pocong x={135} y={620} s={2.1} look={[0, 1]} head={-6 + t * 8} /></Par></Panggung>
  );
  if (t < c) return (
    <Panggung amb="#10132a" bloom={0.32} from={[135, 226, 1.08]} to={[135, 220, 1.2]} sinar={[{ x: 135, y: 180, r: 220, c: PUCAT, i: 0.95 }]}><Par d={0.6}><Pojok /></Par><Par><Kunti x={135} y={190 + (t - b) * 14} s={2} r={6} tangan /></Par></Panggung>
  );
  return (
    <Panggung amb="#17142c" bloom={0.32} from={[135, 236, 1.08]} to={[135, 230, 1.22]} sinar={[{ x: 150, y: 220, r: 220, c: AYU, i: 0.95 }, { x: 10, y: 350, r: 170, c: BOHLAM, i: 0.5 }]}><Par d={0.6}><Pojok /></Par><Par><Ayu x={135} y={600} s={2.15} eyes="wide" senyum={ramp(t, c, c + 1.2)} head={8} /></Par></Panggung>
  );
};
