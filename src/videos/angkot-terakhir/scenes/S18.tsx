import React from "react";
import { Ibu, Par, Room, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { HPB, Rani } from "../tokoh";

export const S18: React.FC = () => {
  const { t, line } = useShot(); const b = line(0).a + 1.4; const k = ramp(t, b, b + 0.6);
  return (
    <Panggung amb="#2c2434" bloom={0.36} from={[135, 262, 1.04]} to={[135, 250, 1.2]} sinar={[{ x: 60, y: 170, r: 260, c: BOHLAM, i: 0.95, fl: 0.04 }, { x: 250, y: 190, r: 140, c: "#8ea4d8", i: 0.5 }, { x: 190, y: 270, r: 90, c: HPB, i: k * 0.7 }, { x: 110, y: 420, r: 120, c: BOHLAM, i: 0.6 }]}>
      <Par d={0.8}><Room night /><g filter="url(#sh)"><rect x={176} y={110} width={84} height={96} fill="#4a301e" /></g><rect x={183} y={117} width={70} height={82} fill="#1a2752" /><path d="M218 117 V199 M183 158 H253" stroke="#4a301e" strokeWidth="4" /></Par><Par><Ibu x={74} y={556} s={1.5} brow="sad" mouth="flat" look={[3, 0.6]} head={6} /><Rani x={168} y={580} s={1.62} eyes="half" noBlink brow="sad" mouth="flat" look={[-2 + k * 2, 3 - k * 2.4]} head={-4} /><g transform={`translate(${222 - k * 0} ${470 - k * 160}) rotate(12)`}><rect x={-11} y={-30} width={22} height={58} rx={4} fill="#101015" filter="url(#sh)" /><path filter="url(#cut)" d="M-18 190 L-16 10 Q-20 -14 -6 -18 L12 -20 Q22 -12 18 12 L38 190Z" fill="#c9772e" /><path filter="url(#cut)" d="M-16 14 Q-20 -14 -6 -18 L12 -20 Q22 -12 18 14Z" fill="#b98253" /></g><g transform={`translate(104 ${404 + k * 4}) rotate(-8)`}><path filter="url(#cut)" d="M-32 -19 L31 -20 L33 18 L-31 20Z" fill="#e6d8b2" /><Tx x={0} y={-5} s={7.5} w={800} c="#7a2a20">Ibu (rumah)</Tx><path d="M-24 4 q5 -5 8 0 t8 0 t8 0 t8 0 M-22 12 q4 -4 7 0 t7 0" stroke="#2a1a10" strokeWidth="1.5" fill="none" /></g></Par>
    </Panggung>
  );
};
