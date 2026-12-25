import React from "react";
import { Par, Sky, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { BambuDepan, Dimas, KebunBambu, NILA, Raka, SOSOK } from "../tokoh";

export const S08: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 0.35; const h = t > a; const k = ramp(t, a, a + 0.2);
  return (
    <Panggung amb="#111831" bloom={0.34} from={[135, 262, 1.02]} to={[118, 236, 1.2]} sinar={[{ x: 135, y: 392, r: 170, c: "#a9d4ff", i: 0.9 - k * 0.25 }, { x: 270, y: 180, r: 190, c: SOSOK, i: 0.2 + k * 0.4 }]} rim={<Par><Rim id="r8" c={NILA} dx={-2} o={0.6}><Dimas sampir x={88} y={524} s={1.45} head={3} /></Rim></Par>} depan={<BambuDepan />}>
      <Par d={0.1}><Sky m="night" /></Par><KebunBambu gelap /><Par><Raka x={196} y={530} s={1.4} eyes={h ? "wide" : "happy"} noBlink={h} mouth={h ? "open" : "smile"} look={[h ? -4.6 : -2, h ? 0 : 3]} brow={h ? "up" : "flat"} head={-7 + k * 5} /><Dimas sampir x={88} y={524} s={1.45} eyes={h ? "wide" : "happy"} noBlink={h} mouth={h ? "flat" : "smile"} look={[h ? 4 : 2, h ? -1 : 3]} brow={h ? "up" : "flat"} head={3} /></Par>
    </Panggung>
  );
};
