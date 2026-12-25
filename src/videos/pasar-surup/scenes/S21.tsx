import React from "react";
import { Easing } from "remotion";
import { Damar, Par, RED, Rain, Stage, Tx, ramp, useShot } from "../kit";

export const S21: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.12, 0.3, 0, 1, Easing.in(Easing.quad)); const ink = ramp(t, 0.4, 2, 0, 1);
  return (
    <Stage mood="night" from={[135, 262, 1.02]} to={[135, 260, 1.12]} tint={0.3} shake={t > 0.3 && t < 0.5 ? 5 : 0}>
      <Par><rect x={-100} y={-100} width={500} height={700} fill="#6a5138" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-20 + i * 58} -100 V600`} stroke="#2e2116" strokeWidth="3" />)}
        <g transform="rotate(-1.5 135 230)"><g filter="url(#cut)"><path d="M46 104 L222 100 L226 344 L184 350 L48 346Z" fill="#e8dfc8" /></g><Tx x={135} y={138} s={18.5} c={RED} w={900}>ORANG HILANG</Tx><Tx x={135} y={160} s={14} w={800}>DAMAR, 23 TAHUN</Tx>
          <svg x={74} y={170} width={122} height={106} viewBox="74 170 122 106"><rect x={74} y={170} width={122} height={106} fill="#8ea39d" /><Damar x={135} y={398} s={1.05} mouth="smile" noBlink shadow={false} /></svg>
          {[88, 118, 152, 178].map((x, i) => <path key={x} d={`M${x} ${160 + i * 4} q2 ${20 + ink * 50} -1 ${30 + ink * 70}`} stroke="#20160f" strokeWidth="1.6" opacity={0.35 * ink} fill="none" />)}<circle cx={135} cy={108} r={4} fill="#b9b3a2" filter="url(#sh)" /></g>
        {t > 0.12 && <g transform={`translate(135 304) rotate(-7) scale(${1.85 - k * 0.9})`} opacity={k}><path filter="url(#cut)" d="M-118 -20 L116 -22 L120 18 L-114 21Z" fill={RED} /><Tx x={0} y={6} s={15.5} c="#fff4e0" w={900} ls={0.4}>PENCARIAN DIHENTIKAN</Tx></g>}</Par>
      <Rain o={0.75} n={90} />
    </Stage>
  );
};
