import React from "react";
import { Par, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, Gelas, Pojok } from "../tokoh";

export const S09: React.FC = () => {
  const { t, line } = useShot(); const a = line(1).a;
  return (
    <Panggung amb="#1d1c30" bloom={0.34} from={[135, 250, 1]} to={[140, 264, 1.22]} sinar={[{ x: 60, y: 130, r: 250, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 222, y: 250, r: 150, c: ALAS, i: 0.55 }]} depan={<g transform={`translate(135 ${ramp(t, 0.1, 0.35, 580, 432)}) rotate(1.5)`}><path filter="url(#cut)" d="M-112 -30 L110 -33 L113 28 L-110 30Z" fill="#e6d8b2" /><Tx x={0} y={-5} s={14.5} w={900} c="#7a2a20">2. Gelas tidak dipegang?</Tx><Tx x={0} y={16} s={14.5} w={900} c="#7a2a20">Jangan ditanya</Tx></g>}>
      <Par d={0.8}><Pojok /></Par><Par><g opacity={ramp(t, a + 0.9, a + 2.4) * 0.92}><path d="M88 340 Q78 214 112 190 Q104 118 142 112 Q180 118 172 190 Q206 214 196 340Z" fill="#07060a" filter="url(#blurS)" /></g><g filter="url(#sh)"><path d="M-40 336 H310 V352 H-40Z" fill="#8f6239" /><path d="M-40 352 H310 V560 H-40Z" fill="#5a3a24" /></g><Gelas x={140} y={334} s={2.1} uap={1} /></Par>
    </Panggung>
  );
};
