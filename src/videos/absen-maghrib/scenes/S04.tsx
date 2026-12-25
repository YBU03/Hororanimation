import React from "react";
import { Par, Sky, Sun, useShot, walk } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { BambuDepan, Dimas, KebunBambu, Raka, SENJA } from "../tokoh";

export const S04: React.FC = () => {
  const { q, t } = useShot(); const w = walk(q, 1.25, 26), v = walk(q + 0.3, 1.25, 26);
  return (
    <Panggung amb="#3a2434" bloom={0.36} from={[120, 262, 1.04]} to={[156, 262, 1.12]} sinar={[{ x: 236, y: 226, r: 270, c: SENJA, i: 1 }, { x: 60, y: 400, r: 170, c: "#8a5a9a", i: 0.5 }]} rim={<Par><Rim id="r4" c="#ffb27a" dx={-2} o={0.6}><Dimas sampir x={96 + t * 8} y={440 + w.bob} s={1} {...{ ll: w.ll, rl: w.rl, la: w.la, ra: w.ra }} head={5} /></Rim></Par>} depan={<BambuDepan />}>
      <Par d={0.1}><Sky m="dusk" /><Sun x={226} y={236} r={30} /></Par><KebunBambu /><Par><Dimas sampir x={96 + t * 8} y={440 + w.bob} s={1} eyes="happy" mouth="smile" ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} head={5} /><Raka x={182 + t * 8} y={446 + v.bob} s={0.97} eyes="happy" mouth="smile" look={[-3, 0]} ll={v.ll} rl={v.rl} la={v.la} ra={v.ra} head={-6} /></Par>
    </Panggung>
  );
};
