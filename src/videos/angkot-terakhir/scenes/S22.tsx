import React from "react";
import { Fog, Par, useShot } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { Angkot, Arwah, Duduk, HPB, Kabin, LayarHP, MATI } from "../tokoh";

export const S22: React.FC = () => {
  const { t, dur } = useShot(); const b = 1.75; const c = dur - 0.32; const v = Math.floor((t - b) * 1.7) % 2 === 0 ? Math.sin(t * 90) * 1.8 : 0; const on = t > b + 0.35;
  if (t < b) return (
    <Panggung amb="#10172f" bloom={0.44} from={[135, 262, 1.02]} to={[135, 262, 1.08]} sinar={[{ x: 250 - t * 190, y: 330, r: 190, c: "#ffe9b0", i: 0.9 }, { x: 330 - t * 190, y: 300, r: 170, c: MATI, i: 0.85 }]} depan={<Fog y={430} o={0.3} c="#8ea0d8" alas />}>
      <Par d={0.5}><rect x={-250} y={-250} width={800} height={620} fill="#1c2b58" />{[-30, 40, 110, 190, 260].map((x, i) => <Pohon key={x} x={x} w={18} c="#101b3c" seed={"r5" + i} />)}</Par><rect x={-250} y={370} width={800} height={400} fill="#363d50" /><Par><Angkot x={390 - t * 210} y={418} s={1} kepala={3} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#0f1a22" bloom={0.42} redup={t > c ? 1 : 0} shake={1} from={[135, 280, 1.04]} to={[135, 322, 1.62]} sinar={[{ x: 135, y: 310, r: 150, c: HPB, i: on ? 1 : 0.15 }, { x: 135, y: 140, r: 200, c: MATI, i: 0.55, fl: 0.2 }]}>
      <Par><Kabin />{[12, 258].map((x, i) => <Duduk key={x} id={"z" + i} x={x} y={410} hp={0.4}><Arwah v={i} x={0} y={0} head={i ? -9 : 9} la={[-6, -40]} ra={[6, 40]} /></Duduk>)}<ellipse cx={135} cy={342} rx={34} ry={6} fill="#0004" /><LayarHP x={135 + (on ? v : 0)} y={306} s={0.3} r={-6 + (on ? v : 0)} nama="Rumah" tangan={false} nyala={on ? 1 : 0} bat={1} /></Par>
    </Panggung>
  );
};
