import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { NEON, Pabrik, Pekerja } from "../tokoh";

export const S22: React.FC = () => {
  const { t, line } = useShot(); const b = line(0).a + 0.9; const k = t > b + 0.4;
  return (
    <Panggung amb="#2a1e28" bloom={0.36} shake={t > 0.3 ? 4 : 1} from={[135, 250, k ? 1.0 : 1.3]} to={[135, 244, k ? 1.14 : 1.5]} sinar={[{ x: 135, y: 170, r: 270, c: Math.sin(t * 9) > 0.3 ? "#ff5a48" : NEON, i: 0.85, fl: 0.3 }]}>
      <Par d={0.7}><Pabrik jalan={0} nyala={() => (Math.sin(t * 9) > 0.3 ? 0 : 1)} /></Par><Par>{k && <><Pekerja v={0} x={26} y={516} s={1.42} eyes="wide" noBlink brow="sad" mouth="open" talk={0.7 + osc(t, 0.13, 0.25)} head={-14 + osc(t, 0.3, 6)} la={[150, 24]} ra={[-150, -24]} /><Pekerja v={3} x={246} y={516} s={1.42} eyes="closed" noBlink brow="sad" mouth="open" talk={0.7 + osc(t, 0.15, 0.25)} head={14 + osc(t, 0.27, 6)} la={[150, 24]} ra={[-150, -24]} /></>}<Pekerja v={2} x={135} y={590} s={1.7} eyes="wide" noBlink brow="sad" mouth="open" talk={t > 0.25 ? 0.8 + osc(t, 0.12, 0.2) : 0.3} head={osc(t, 0.34, 8)} look={[0, -2]} la={[152, 26]} ra={[-152, -26]} /></Par>
    </Panggung>
  );
};
