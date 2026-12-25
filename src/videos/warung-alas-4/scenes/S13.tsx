import React from "react";
import { Fog, Par, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Bagas, Bangku, Hutan, Warung } from "../../warung-alas-1/tokoh";
import { FAJAR } from "../tokoh";

export const S13: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 2.6, 38);
  return (
    <Panggung amb="#8a8474" bloom={0.32} from={[135, 268, 1.02]} to={[135, 262, 1.16]} sinar={[{ x: 210, y: 90, r: 330, c: FAJAR, i: 0.9 }]} depan={<Par d={1.6}><Fog y={456} o={0.3} c="#e8dcc4" alas /></Par>}>
      <Hutan m="day" jalan /><Par><Warung on={0} /><Bangku x={214} y={404} w={62} /></Par><Par d={1.2}><Bagas handuk={false} shadow={false} x={128 + t * 6} y={446 + t * 22 + w.bob * 2} s={0.95 + t * 0.13} eyes="wide" brow="sad" mouth="open" ll={w.ll} rl={w.rl} la={[w.la[0], -60]} ra={[w.ra[0], 60]} lean={3} /></Par>
    </Panggung>
  );
};
