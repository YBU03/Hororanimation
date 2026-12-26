import React from "react";
import { Ibu, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { RACUN, Kaki, Seram, Teras } from "../tokoh";

export const S32: React.FC = () => {
  const { t, dur } = useShot(); const o = ramp(t, 0.35, 1.3); const p = ramp(t, 1.55, 2.5); const c = dur - 0.4;
  return (
    <Panggung amb="#1a1f38" bloom={0.4} redup={t > c ? 1 : 0} shake={p > 0.95 ? 1.4 : 0.3} from={[135, 240, 1]} to={[135, 240, 1]} sinar={[{ x: 135, y: 220, r: 210, c: BOHLAM, i: 0.95 - p * 0.3 }, { x: 135, y: 240, r: 170, c: RACUN, i: p * 0.8 }]}>
      <g transform={`translate(135 240) scale(${1.45 + t * 0.05 + p * 1.6}) translate(${-98} ${-(236 + p * 148)})`}><Teras buka={o * 0.9} dalam={<><rect x={43} y={131} width={90} height={280} fill="#e8b060" /><Ibu float shadow={false} x={98} y={398} s={1.04} eyes="wide" noBlink mouth="smile" head={11} look={[0, 0]} onHead={<Seram mata={0} senyum={ramp(t, 1.1, 1.5)} kulit="#a87048" />} /><Kaki x={98} y={394} s={1.04} balik kulit="#a87048" tungkai={9} /></>} /></g>
    </Panggung>
  );
};
