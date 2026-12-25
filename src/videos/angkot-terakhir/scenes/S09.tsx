import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { Angkot, MATI } from "../tokoh";

export const S09: React.FC = () => {
  const { t, dur } = useShot(); const k = t / dur;
  return (
    <Panggung amb="#131b38" bloom={0.44} shake={2} from={[135, 262, 1.04]} to={[135, 262, 1.1]} sinar={[{ x: 40 - k * 60, y: 330, r: 200, c: "#ffe9b0", i: 0.9 }, { x: 150 - k * 60, y: 280, r: 170, c: MATI, i: 0.8 }, { x: 330 - k * 420, y: 180, r: 150, c: BOHLAM, i: 0.9 }]} depan={<Par d={1.6}>{[0, 1].map((i) => <Pohon key={i} x={((i * 260 + t * 560) % 560) - 140} w={24} c="#04060c" seed={"p9" + i} />)}</Par>}>
      <Par d={0.4}><rect x={-250} y={-250} width={800} height={600} fill="#1c2b58" />{Array.from({ length: 12 }, (_, i) => <Pohon key={i} x={((i * 52 + t * 150) % 620) - 170} w={14} c="#101b3c" seed={"q9" + i} />)}</Par><rect x={-250} y={366} width={800} height={400} fill="#363d50" /><Par d={0.9}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((i * 120 + t * 620) % 600) - 170} y={440} width={56} height={6} fill="#d8cfae" opacity=".8" />)}<g transform={`translate(${-190 + k * 560} 0)`} filter="url(#cut)"><rect x={96} y={166} width={6} height={204} fill="#20262a" /><path d="M66 158 H132 L126 170 H72Z" fill="#20262a" /><rect x={78} y={170} width={42} height={6} fill="#ffe2a0" /></g></Par><Par><Angkot x={148 - k * 16} y={418} s={1.02} laju={1.5} /></Par>
    </Panggung>
  );
};
