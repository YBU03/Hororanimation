import React from "react";
import { Par, Sky, ramp, useShot } from "../../pasar-surup/kit";
import { API, Arga, Bapak, Panggung, Pohon, Rim } from "../cahaya";

export const S14: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const k = ramp(t, b - 0.9, b + 0.5); const st = t > b;
  const A = <Arga x={104} y={596} s={2.15} lampu={0} pack="#3f5a45" noBlink={st} eyes={t > line(0).b - 0.6 ? "wide" : "half"} brow="up" look={[st ? 4.4 : 2, 0]} head={st ? 5 : 0} mouth={st ? "open" : "flat"} />;
  const B = <Bapak x={218} y={424} s={0.98} eyes="half" brow="sad" shadow={false} look={[-3, 0]} />;
  return (
    <Panggung amb="#0b0f24" bloom={0.32} from={[128, 246, 1]} to={[142, 234, 1.2]} sinar={[{ x: -30, y: 380, r: 260, c: API, i: 0.9, fl: 0.14 }, { x: 222, y: 300, r: 130, c: "#cfe0ff", i: k * 0.85, sy: 1.4 }]} rim={<Par><Rim id="r14" c="#ffab5e" dx={2.4} o={0.7}>{A}</Rim><g opacity={k}><Rim id="r14b" c="#e4edff" dx={-1.4} o={0.6}>{B}</Rim></g></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><Par d={0.5}><Pohon x={262} w={30} c="#2a3150" seed="ag" /><Pohon x={176} w={16} c="#232a48" seed="ah" /></Par><Par><g opacity={k} filter="url(#lembut)">{B}</g><filter id="lembut"><feGaussianBlur stdDeviation={1.8 - k * 0.9} /></filter>{A}</Par>
    </Panggung>
  );
};
