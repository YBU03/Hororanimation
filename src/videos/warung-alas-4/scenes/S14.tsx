import React from "react";
import { Fog, Par, osc, useShot, walk } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, Bagas, Bangku, Hutan, Warung } from "../../warung-alas-1/tokoh";
import { FAJAR } from "../tokoh";

export const S14: React.FC = () => {
  const { t, q, line } = useShot(); const h = line(0).a + 1.35; const w = walk(q, 2.6, 38); const c = t < h * 0.5 ? 0 : t < h ? 1 : 2; const m = [1, 0.8, 0.6][c];
  if (c < 2) return (
    <Panggung amb={["#7a7566", "#5f5a5e"][c]} bloom={0.3} from={[135, 268, 1.1]} to={[135, 262, 1.18]} sinar={[{ x: c ? 60 : 210, y: 110, r: 320, c: FAJAR, i: 0.9 * m }]} depan={<><Fog y={450} o={0.45} c="#e0d6c4" alas /><Par d={2}><Pohon x={(c ? 330 : -70) + (c ? -1 : 1) * t * 90} w={60} c="#0d0a0c" seed={"lr" + c} /></Par></>}>
      <Hutan m="day" jalan /><Par><g transform={c ? "translate(270 0) scale(-1 1)" : undefined}><Bagas handuk={false} shadow={false} back x={120 + t * 10} y={448 - t * 12 + w.bob * 2} s={0.95 - t * 0.06} ll={w.ll} rl={w.rl} la={[w.la[0], -60]} ra={[w.ra[0], 60]} /></g></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#4a4656" bloom={0.36} shake={t < h + 0.25 ? 8 : 0.5} from={[135, 262, 1.02]} to={[135, 246, 1.26]} sinar={[{ x: 135, y: 236, r: 180, c: BOHLAM, i: 0.95, fl: 0.1 }, { x: 40, y: 60, r: 260, c: ALAS, i: 0.5 }]} depan={<Fog y={452} o={0.35} c="#b8b8cc" alas />}>
      <Hutan m="dusk" jalan /><Par><Warung on={1} ayun={osc(t, 1.8, 6)} /><Bangku x={214} y={404} w={62} /></Par><Par d={1.2}><Bagas handuk={false} shadow={false} back x={104} y={520} s={1.12} head={osc(t, 0.5, 2)} la={[16, -20]} ra={[-16, 20]} /></Par>
    </Panggung>
  );
};
