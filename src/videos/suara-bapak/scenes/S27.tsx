import React from "react";
import { Ibu, Par, Room, ramp, useShot } from "../../pasar-surup/kit";
import { API, Arga, Panggung, Peniru, Rim } from "../cahaya";

export const S27: React.FC = () => {
  const { t, line } = useShot(); const p = line(0).b - 0.5; const o = ramp(t, p, p + 0.9); const cut = ramp(t, 3.35, 3.45);
  const I = <Ibu x={150} y={452} s={1.16} eyes={o > 0.2 ? "wide" : "happy"} noBlink brow="sad" mouth="smile" look={[4, 0]} head={5} ra={[-68, -20]} />;
  return (
    <Panggung amb="#120c18" bloom={0.44} redup={cut} from={[128, 256, 1.02]} to={[166, 236, 1.3]} sinar={[{ x: 262, y: 270, r: 90 + o * 230, c: API, i: 0.7 + o * 0.3, fl: 0.2, sy: 1.5 }, { x: 90, y: 260, r: 230, c: "#7d6cc0", i: 0.85 }]} rim={<Par><Rim id="r27" c="#ffc27a" dx={-2} o={0.5 + o * 0.5}>{I}</Rim></Par>}>
      <Par><Room night /><g filter="url(#sh)"><rect x={204} y={96} width={140} height={300} fill="#4a301e" /></g><rect x={214} y={106} width={130} height={286} fill={o > 0 ? "#ffb458" : "#6b452a"} />
        {o > 0.05 && <g opacity={o}><Peniru x={262} y={420} s={1.2} senyum={1} top="#1a0d0a" bottom="#1a0d0a" skin="#3a2218" hairC="#1a0d0a" over={null} head={-9} /></g>}<path filter="url(#sh)" d={`M${214 + o * 34} 106 H360 V392 H${214 + o * 34}Z`} fill="#6b452a" /><circle cx={226 + o * 34} cy={270} r={6} fill="#c9993c" filter="url(#sh)" />
        <Arga x={52} y={470} s={1.12} selimut eyes="wide" noBlink brow="sad" mouth="open" look={[4.4, 0]} head={6} lean={5} ra={[-ramp(t, 0.4, 1, 20, 82), -6]} la={[14, 10]} />{I}</Par>
    </Panggung>
  );
};
