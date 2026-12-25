import React from "react";
import { Grass, Ground, Hills, Par, Path, Pine, Sky, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Arga, Panggung, Rim, SENJA } from "../cahaya";

export const S04: React.FC = () => {
  const { t, q, dur } = useShot(); const w = walk(q, 1.1); const k = ramp(t, 0.2, dur); const on = t > 1.5 ? 1 : 0;
  const A = <Arga x={112 + t * 9} y={438 + t * 5 + w.bob} s={1.02} lampu={on} pack="#3f5a45" look={[2, 1.4]} ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} />;
  return (
    <Panggung amb={k > 0.5 ? "#1c2140" : "#2b2036"} bloom={0.3} from={[118, 262, 1.04]} to={[148, 262, 1.12]} sinar={[{ x: -10, y: 220, r: 270, c: SENJA, i: 1 - k * 0.72 }, { x: 178, y: 376, r: 104, c: "#fff0c0", i: on }, { x: 126, y: 300, r: 70, c: "#ffe9b8", i: on * 0.5 }]} rim={<Par><Rim id="r4" c="#ff9a58" dx={2} o={0.95 - k * 0.6}>{A}</Rim></Par>}>
      <Par d={0.1}><Sky m="dusk" /></Par><Hills m="dusk" /><Par d={0.85}><Ground m="dusk" y={358} /><Path c="#8a4a26" /><Pine x={22} y={402} s={1.2} c="#33180f" /><Pine x={250} y={394} s={1.35} c="#33180f" /></Par>
      <Par><path d={`M${106 + t * 9} ${442 + t * 5} l160 -26 l8 14 l-150 20Z`} fill="#0a0508" opacity={0.55 * (1 - k)} filter="url(#blurS)" />{A}{on > 0 && <path d={`M${120 + t * 9} ${238 + t * 5} L250 372 L150 424Z`} fill="#fff3c0" opacity=".13" />}</Par><Par d={1.6}><Grass y={488} c="#14090a" h={48} n={34} /></Par>
    </Panggung>
  );
};
