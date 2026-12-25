import React from "react";
import { random } from "remotion";
import { Bayu, ORANGE, Par, Perempuan, Phone, Sky, Stage, Sun, Tx, osc, ramp, useShot } from "../kit";

export const S36: React.FC = () => {
  const { t, f, line } = useShot(); const g = t < 0.55; const e = line(1 - 1).a + 0.5;
  return (
    <Stage mood="dusk" from={[135, 250, 1.1]} to={[135, 250, 1.22]} shake={g ? 6 : 0} tint={0.1}>
      <Par d={0.2}><Sky m="dusk" /><Sun x={135} y={ramp(t, 0, 3.4, 400, 470)} r={44} /></Par>
      <Par><Phone rot={g ? osc(t, 0.2, 2) : 0}><rect width={170} height={314} fill="#07090f" />
        {g ? <><g transform={`translate(${(random("g" + f) - 0.5) * 30} 0)`}><svg viewBox="50 170 170 314" width={170} height={314}><Sky m="fog" /><Bayu x={120} y={556} s={1.72} eyes="wide" mouth="open" noBlink /><Perempuan x={176} y={560} s={1.6} eyes="wide" mouth="smile" /></svg></g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-10} y={random(`gy${f}${i}`) * 314} width={190} height={2 + random(`gh${f}${i}`) * 16} fill={["#ff3b2f", "#1ce0d0", "#000", "#fff"][i % 4]} opacity={random(`go${f}${i}`) * 0.6} />)}</>
          : <g opacity={ramp(t, e - 0.3, e)}><circle cx={85} cy={108} r={20} fill="none" stroke="#4c556b" strokeWidth="2.6" /><path d="M71 122 L99 94" stroke="#4c556b" strokeWidth="3" /><Tx x={85} y={158} s={15} c="#fff" w={800}>Siaran berakhir</Tx><Tx x={85} y={196} s={34} c={ORANGE} w={900}>17.45</Tx><Tx x={85} y={216} s={9} c="#7d879e">Sinyal terputus</Tx></g>}</Phone></Par>
    </Stage>
  );
};
