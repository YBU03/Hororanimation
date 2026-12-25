import React from "react";
import { Par, useShot, walk } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { BOHLAM, Bangku, Hutan, SENJA, Warung } from "../../warung-alas-1/tokoh";
import { BagasTua, Jatuh, Pemuda } from "../tokoh";

export const S17: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 1.2, 22);
  return (
    <Panggung amb="#5a3a38" bloom={0.34} from={[135, 262, 1.02]} to={[142, 262, 1.16]} sinar={[{ x: 30, y: 200, r: 290, c: SENJA, i: 1 }, { x: 150, y: 240, r: 140, c: BOHLAM, i: 0.8 }]} depan={<Par d={1.7}><Pohon x={292} w={50} c="#0a0608" seed="m3" /></Par>}>
      <Hutan m="dusk" jalan /><Par><Warung isi={<BagasTua back x={176} y={422} s={0.88} />} /><Bangku x={214} y={404} w={62} /><Jatuh x={42 + t * 17} y={456} w={32} l={90} o={0.6} /><Pemuda back x={40 + t * 17} y={456 + w.bob} s={0.98} ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} /></Par>
    </Panggung>
  );
};
