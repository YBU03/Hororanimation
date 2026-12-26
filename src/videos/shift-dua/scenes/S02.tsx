import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { Mesin, NEON, Pabrik, Sari, Wati } from "../tokoh";

export const S02: React.FC = () => {
  const { t } = useShot(); const n = osc(t, 0.7, 3);
  return (
    <Panggung amb="#5a6a66" bloom={0.32} from={[120, 250, 1.04]} to={[150, 240, 1.2]} sinar={[{ x: 120, y: 160, r: 280, c: NEON, i: 0.9 }, { x: 110, y: 300, r: 140, c: BOHLAM, i: 0.7 }]}>
      <Par d={0.75}><Pabrik jam={7.6} /></Par><Par><Sari x={214} y={506} s={1.42} eyes="happy" mouth="smile" head={-6 - n} /><Wati x={98} y={512} s={1.5} eyes="happy" mouth={Math.sin(t * 9) > 0 ? "open" : "smile"} noBlink head={6 + n} la={[-14, -50]} ra={[14, 50]} /><Mesin x={104} y={424} s={1.45} jalan={0.8} /></Par>
    </Panggung>
  );
};
