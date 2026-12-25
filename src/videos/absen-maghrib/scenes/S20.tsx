import React from "react";
import { Ibu, Par, Room, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Kursi, LAMPU, Meja, SOSOK, Sosok } from "../tokoh";

export const S20: React.FC = () => {
  const { t, q, line } = useShot(); const a = line(0).b - 0.35, b = line(1).a - 0.15; const off = t > a && t < b; const on = t < a ? (Math.floor(t * 13) % 3 ? 1 : 0.3) : off ? 0 : 1; const sd = 1 - ramp(t, b, b + 1.6);
  return (
    <Panggung amb={off ? "#05060a" : "#33271f"} bloom={0.34} from={[135, 250, 1.02]} to={[150, 270, 1.3]} sinar={[{ x: 135, y: 180, r: 270, c: LAMPU, i: on }, { x: 170, y: 300, r: 130, c: SOSOK, i: t < a ? 0.7 : 0, fl: 0.4 }]}>
      <Par><Room night /><g transform={`rotate(${osc(q, 1.3, 5 * sd)} 135 -60)`}><path d="M135 -200 V124" stroke="#2a2018" strokeWidth="2" /><path d="M112 140 Q135 108 158 140Z" fill="#7a3f2a" filter="url(#sh)" /><circle cx={135} cy={142} r={7} fill={on > 0.2 ? "#fff0c0" : "#4a4238"} /></g>
        <Kursi x={178} y={424} s={1.15} />{t < a && <Sosok x={178} y={436} s={0.95} senyum={0.9} head={osc(t, 0.14, 13)} />}{t >= b && <g filter="url(#cut)" transform="translate(178 352)"><path d="M-30 0 Q-34 -10 -10 -9 Q8 -16 28 -6 Q38 6 30 14 L36 58 L20 40 L8 62 L-4 16 Q-26 16 -30 0Z" fill="#2f5f9a" /><path d="M-22 -4 Q4 4 30 2 M12 14 L20 40" stroke="#e9e3cf" strokeWidth="1.6" fill="none" /></g>}<Meja x={120} y={372} w={130} />
        {t >= b && <Ibu x={54} y={440} s={1.06} eyes="wide" brow="sad" look={[4, 0]} mouth="open" head={5} la={[30, -130]} />}</Par>
    </Panggung>
  );
};
