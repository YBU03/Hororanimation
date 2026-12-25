import React from "react";
import { Par, useShot, walk } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Hutan, Karso, SENJA, Warung } from "../tokoh";

export const S04: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 1.2, 22);
  return (
    <Panggung amb="#4e3038" bloom={0.34} from={[135, 262, 1.02]} to={[148, 262, 1.1]} sinar={[{ x: 30, y: 210, r: 280, c: SENJA, i: 1 }, { x: 150, y: 240, r: 130, c: BOHLAM, i: 0.7 }]} depan={<Par d={1.7}><Pohon x={292} w={50} c="#0a0608" seed="d3" /></Par>}>
      <Hutan m="dusk" jalan /><Par><Warung isi={<Karso x={176} y={422} s={0.88} look={[-4, 1]} mouth="smile" head={-5} />} /><Bagas handuk={false} pack="#3f5a45" back x={34 + t * 24} y={456 + w.bob} s={0.98} ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} /></Par>
    </Panggung>
  );
};
