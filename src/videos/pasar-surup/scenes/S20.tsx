import React from "react";
import { Easing } from "remotion";
import { BigHand, Damar, Ground, Hills, Par, Phone, RED, Sky, Stage, Tx, Wall, ramp, useShot } from "../kit";

export const S20: React.FC = () => {
  const { t } = useShot(); const p = 1.35; const k = ramp(t, p + 0.1, p + 0.75, 1, 0, Easing.in(Easing.quad)); const down = ramp(t, 0.6, p, 120, 0) - 5 * Number(t > p && t < p + 0.12) + ramp(t, p + 0.3, p + 0.9, 0, 190);
  return (
    <Stage mood="night" from={[135, 250, 1.06]} to={[142, 268, 1.24]} tint={0.1}>
      <rect x={-100} y={-100} width={500} height={700} fill="#26335c" />
      <Par><Phone><rect width={170} height={314} fill="#0c0f18" />
          <g transform={`translate(${85 * (1 - k)} ${110 * (1 - k)}) scale(${Math.max(0.001, k)})`}><svg viewBox="20 150 230 300" width={170} height={222}><Sky m="fog" /><Hills m="fog" y={290} /><Ground m="fog" y={360} /><Wall x0={170} x1={280} y={440} rows={3} seed="h" /><Damar x={100} y={440} mouth="smile" rl={[-70, 0]} lean={-9} ra={[-60, -40]} la={[40, -20]} /></svg></g>
          {k < 0.02 && <><circle cx={85} cy={100} r={22} fill="none" stroke="#56607a" strokeWidth="2.5" /><path d="M70 115 L100 85" stroke="#56607a" strokeWidth="3" /><Tx x={85} y={146} s={10} c="#8791ab">Video disembunyikan</Tx></>}
          <rect width={170} height={314} fill="#05070d" opacity={0.55 * k} /><g opacity={t > p + 0.2 ? k : 1}><rect x={8} y={142} width={154} height={82} rx={10} fill="#2a3250" /><Tx x={85} y={168} s={13} c="#fff">Sembunyikan video?</Tx><rect x={16} y={182} width={58} height={30} rx={7} fill="#4a5576" /><Tx x={45} y={201} s={10.5} c="#fff">Batal</Tx><rect x={80} y={182} width={76} height={30} rx={7} fill={t > p && t < p + 0.25 ? "#6f1210" : RED} /><Tx x={118} y={201} s={10} c="#fff">Sembunyikan</Tx></g></Phone>
        <BigHand x={172} y={302 + down} r={-8} s={1.05} /></Par>
    </Stage>
  );
};
