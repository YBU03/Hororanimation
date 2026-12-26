import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { DINGIN, FotoGaji, Mesin, Pabrik } from "../tokoh";

export const S32: React.FC = () => {
  const { t, dur } = useShot(); const a = 1.75, b = 2.15, c = dur - 0.35; const ked = t > a && t < b; const h = t > b; const m = t > 3.2;
  return (
    <Panggung amb={h ? "#1a2230" : "#4a4238"} bloom={0.4} redup={t > c ? 1 : ked ? 0.96 : 0} shake={h && t < b + 0.25 ? 6 : m ? 0.8 : 0} from={[135, 220, 1.04]} to={[148, 262, 1.14]} sinar={[{ x: 135, y: 200, r: 230, c: h ? DINGIN : BOHLAM, i: 0.95, fl: 0.06 }, { x: 214, y: 430, r: 100, c: BOHLAM, i: m ? 0.9 : 0 }]}>
      <Par d={0.8}><Pabrik jalan={0} nyala={() => 0.12} baris={false} /></Par><Par><FotoGaji id="z" x={135} y={196} s={0.98} r={-2} ada={h ? 0 : 1} /><Mesin x={206} y={432} s={0.95} jalan={m ? 1.2 : 0} lampu={m ? 1 : 0} kain="#e6e2d6" /></Par>
    </Panggung>
  );
};
