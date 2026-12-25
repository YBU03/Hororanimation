import React from "react";
import { Hills, Par, Sky, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Bambu, LAMPU, NILA } from "../tokoh";

export const S06: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 1.1;
  return (
    <Panggung amb="#141b38" bloom={0.36} from={[135, 262, 1]} to={[146, 226, 1.34]} sinar={[{ x: 90, y: 90, r: 240, c: NILA, i: 0.75 }, { x: 60, y: 470, r: 200, c: LAMPU, i: 0.8, fl: 0.1 }]} depan={<Par d={1.6}><Bambu x={262} w={36} c="#04060a" seed="tz" /></Par>}>
      <Par d={0.1}><Sky m="night" /><circle cx={66} cy={104} r={22} fill="#dfe6ff" /></Par><Hills m="night" y={360} />
      <Par><g filter="url(#cut)"><path d="M-60 480 L40 372 H230 L330 480Z" fill="#6d3524" /><path d="M116 390 V190 H124 V390Z" fill="#4b4f58" /><path d="M112 172 L60 152 V244 L112 222Z M124 176 L206 128 Q216 196 206 266 L124 218Z" fill="#aeb4b4" /><ellipse cx={207} cy={197} rx={15} ry={69} fill="#6d7478" /><ellipse cx={208} cy={197} rx={8} ry={44} fill="#22262c" /></g>
        {[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return t > a ? <path key={i} d={`M${226 + k * 60} ${197 - 40 - k * 50} Q${246 + k * 72} 197 ${226 + k * 60} ${237 + k * 50}`} stroke="#dfe6ff" strokeWidth="3" fill="none" opacity={(1 - k) * 0.7} strokeLinecap="round" /> : null; })}</Par>
    </Panggung>
  );
};
