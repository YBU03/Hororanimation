import React from "react";
import { Ibu, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Lampu } from "../../warung-alas-1/tokoh";

export const S14: React.FC = () => {
  const { t, talk } = useShot(); const v = talk("Ibu");
  return (
    <Panggung amb="#3a2a2c" bloom={0.42} from={[135, 262, 1.02]} to={[135, 244, 1.22]} sinar={[{ x: 135, y: 170, r: 260, c: BOHLAM, i: 1, fl: 0.04 }, { x: 135, y: 420, r: 170, c: BOHLAM, i: 0.55 }]}>
      <Par d={0.7}><rect x={-250} y={-250} width={800} height={900} fill="#8a6242" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-220 + i * 30} -250 V420`} stroke="#0002" strokeWidth="1.5" />)}<g filter="url(#sh)"><rect x={70} y={96} width={130} height={330} fill="#4a301e" /></g><rect x={80} y={106} width={110} height={320} fill="#ffd79a" /><rect x={-250} y={420} width={800} height={300} fill="#5e4630" /></Par><Par><Lampu x={216} y={128} s={1.2} tali={90} r={osc(t, 2.6, 2)} /><Ibu x={135} y={560} s={1.72} brow="sad" mouth="smile" talk={v} look={[0, 0.5]} head={5} /><g transform="translate(184 288) rotate(12)"><rect x={-10} y={-27} width={20} height={52} rx={4} fill="#1a1a20" filter="url(#sh)" /></g><path filter="url(#cut)" d="M176 470 L170 312 Q166 288 182 284 Q200 280 202 296 Q204 316 200 330 L222 470Z" fill="#93485a" /><path filter="url(#cut)" d="M170 318 Q164 290 176 284 L194 281 Q205 288 201 318Z" fill="#a87048" /></Par>
    </Panggung>
  );
};
