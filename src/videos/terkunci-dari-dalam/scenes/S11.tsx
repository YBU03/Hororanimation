import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Ratna, Ruang } from "../tokoh";

export const S11: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.7, 1.3);
  return (
    <Panggung amb="#332a20" bloom={0.36} from={[135, 250, 1.08]} to={[135, 236, 1.26]} sinar={[{ x: 150, y: 190, r: 220, c: LAMPU, i: 1 }, { x: 20, y: 300, r: 130, c: "#7a9ad8", i: 0.4 }]}>
      <Par d={0.7}><Ruang lemari={0.12} /></Par><Par><Ratna x={135} y={540} s={1.66} eyes={k > 0.5 ? "half" : "open"} look={[k * 2, 1.6 - k * 1.6]} mouth={k > 0.5 ? "smile" : "flat"} head={-4 + k * 8} /></Par>
    </Panggung>
  );
};
