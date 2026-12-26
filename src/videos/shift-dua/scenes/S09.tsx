import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { NEON, Pabrik, PakHadi, Pekerja, Sari, Wati } from "../tokoh";

export const S09: React.FC = () => {
  const { t } = useShot(); const k = t / 5;
  return (
    <Panggung amb="#38484a" bloom={0.34} from={[110, 262, 1.02]} to={[160, 256, 1.16]} sinar={[{ x: 135, y: 130, r: 300, c: NEON, i: 0.95, fl: 0.05 }]}>
      <Par d={0.8}><Pabrik jam={7} jalan={0} /></Par><Par><Pekerja v={0} x={28} y={470} s={1.12} /><Pekerja v={1} x={86} y={474} s={1.12} /><Pekerja v={2} x={248} y={470} s={1.12} /><Sari x={194} y={476} s={1.12} /><Wati pucat x={140} y={468} s={1.1} eyes="open" look={[0, 1.4]} head={0} /></Par><Par d={1.25}><PakHadi back x={52 + k * 26} y={600} s={1.5} head={osc(t, 1.6, 3)} /></Par>
    </Panggung>
  );
};
