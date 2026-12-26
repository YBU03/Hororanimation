import React from "react";
import { Par, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { Laras, Banyu, Bambu, Kebun } from "../tokoh";

export const S09: React.FC = () => {
  const { q, t } = useShot(); const w = walk(q, 1.7, 30); const k = ramp(t, 0.2, 3, 0, 1, (x) => x);
  return (
    <Panggung amb="#80583f" bloom={0.42} from={[130, 262, 1.02]} to={[150, 262, 1.12]} sinar={[{ x: 210, y: 190, r: 320, c: SENJA, i: 0.95 }, { x: 70, y: 350, r: 180, c: BOHLAM, i: 0.8 }]}>
      <Par><Kebun senja={1} /><Bambu x={58} w={30} c="#6e6a30" seed="hit" dasar={452} /><Laras back diri x={84} y={462} s={1.1} head={-3} la={[-150, -40]} ra={[150, 40]} /><Banyu flip x={136 + k * 120} y={452 - k * 42} s={0.86 - k * 0.2} eyes="happy" mouth="smile" ll={w.ll} rl={w.rl} la={[50, -60]} ra={[-50, 60]} /></Par>
    </Panggung>
  );
};
