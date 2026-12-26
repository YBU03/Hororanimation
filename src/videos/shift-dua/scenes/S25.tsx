import React from "react";
import { Par, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { DINGIN, Mesin, Pabrik } from "../tokoh";

export const S25: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 1.1; const j = t > a ? 1 : 0; const n = Math.max(1, Math.min(40, Math.floor(ramp(t, 0.2, 2.2, 0, 1, (x) => x) * 40.5)));
  return (
    <Panggung amb="#121a24" bloom={0.42} shake={j ? 0.7 : 0} from={[135, 262, 1.03]} to={[135, 280, 1.16]} sinar={[{ x: 118, y: 340, r: 130, c: BOHLAM, i: j * 0.95, fl: 0.14 }, { x: 135, y: 140, r: 240, c: DINGIN, i: 0.55 }]}>
      <Par d={0.85}><Pabrik jalan={0} nyala={() => 0.06} /></Par><Par><g transform="translate(135 186)" filter="url(#sh)"><rect x={-38} y={-42} width={76} height={86} fill="#e6d8b2" /><rect x={-38} y={-42} width={76} height={18} fill="#a8433a" /></g><Tx x={135} y={196} s={32} w={900} c="#2a1a10">{String(n)}</Tx><Tx x={135} y={218} s={12} w={800} c="#2a1a10">hari</Tx><Mesin x={135} y={404} s={1.5} jalan={j * 1.2} lampu={j} kain="#e6e2d6" /></Par>
    </Panggung>
  );
};
