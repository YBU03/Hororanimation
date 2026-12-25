import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas } from "../../warung-alas-1/tokoh";
import { BARA, Asap, Besar } from "../tokoh";

export const S25: React.FC = () => {
  const { t, dur } = useShot(); const c = dur - 0.3; const T = [0.1, 0.85, 1.55]; const n = T.filter((x) => t > x).length; const h = T.some((x) => t > x && t < x + 0.22);
  return (
    <Panggung amb="#170d10" bloom={0.36} shake={h ? 9 : 1.2} redup={t > c ? 1 : 0} from={[135, 246, 1.02]} to={[135, 224, 1.2]} sinar={[{ x: 135, y: 220, r: 300, c: BARA, i: 0.95, fl: 0.18 }, { x: 40, y: 430, r: 170, c: BOHLAM, i: h ? 0.2 : 0.8 }]} depan={<Asap x={210} y={500} o={0.16} />}>
      <Par d={0.8}><rect x={-200} y={-200} width={680} height={900} fill="#b3512a" /><Besar x={135} y={[520, 470, 420, 372][n]} s={[0.7, 0.8, 0.95, 1.15][n]} mata={ramp(t, 1.7, 1.85)} /></Par>
      <Par><path fillRule="evenodd" d="M-300 -300 H600 V800 H-300Z M34 74 V446 H236 V74Z" fill="#4a301e" /><rect x={24} y={64} width={222} height={12} fill="#2f1c10" /></Par><Par d={1.3}><Bagas handuk={false} back x={100} y={610} s={1.35} /></Par>
    </Panggung>
  );
};
