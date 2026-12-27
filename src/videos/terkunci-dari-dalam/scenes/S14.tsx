import React from "react";
import { random } from "remotion";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Tangan, Air } from "../tokoh";

export const S14: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#2c4350" bloom={0.4} from={[135, 262, 1.04]} to={[135, 240, 1.26]} sinar={[{ x: 135, y: 220, r: 230, c: "#e4f6ff", i: 1 }]}>
      <Par d={0.8}><rect x={-250} y={-250} width={800} height={1000} fill="#6f8f98" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-250 ${-40 + i * 48} H550 M${-120 + i * 48} -250 V750`} stroke="#0002" strokeWidth="2" />)}</Par>
      <Par><path d="M200 -40 V76 Q200 96 180 96 H150 V112 H128 V90 Q128 76 146 76 H176 V-40Z" fill="#9aa8ac" filter="url(#sh)" /><Air x={139} y={112} h={210} /><g transform={`translate(${142 + osc(t, 0.7, 5)} 262) rotate(${20 + osc(t, 0.7, 6)}) scale(2.500)`}><path d="M-10 -26 L-8 0 H8 L10 -26Z" fill="#e6f6fa" opacity=".55" /><path d="M-10 -26 L-8 0 H8 L10 -26" stroke="#fff" strokeWidth="1.4" fill="none" /><path d="M10 -21 q8 2 5 9 q-2 4 -6 3" stroke="#fff" strokeWidth="1.8" fill="none" /></g><Tangan x={98} y={272} s={1.2} r={48 + osc(t, 0.7, 5)} /><g transform="translate(-44 -14)">{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={176 + random("wx" + i) * 66} cy={190 + random("wy" + i) * 76 + osc(t, 1.2, 2, i)} r={3 + random("wr" + i) * 6} fill="#f4fbff" opacity=".85" />)}</g><path filter="url(#sh)" d="M-60 330 H330 V354 H-60Z" fill="#cfd9da" /><rect x={-60} y={354} width={390} height={300} fill="#7f9096" /></Par>
    </Panggung>
  );
};
