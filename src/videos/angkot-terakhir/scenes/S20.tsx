import React from "react";
import { Mbah, Par, Room, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { Bingkai, Dimas, Telp } from "../tokoh";

export const S20: React.FC = () => {
  const { t, dur } = useShot(); const k = t / dur; const n = Math.min(12, Math.floor(ramp(t, 0.3, 2.6, 0, 1, (x) => x) * 12.5));
  return (
    <Panggung amb="#2a2230" bloom={0.36} from={[135, 262, 1.02]} to={[128, 270, 1.18]} sinar={[{ x: 110, y: 230, r: 230, c: BOHLAM, i: 0.95, fl: 0.05 }, { x: 250, y: 160, r: 160, c: ["#8ea4d8", SENJA][Math.floor(t * 2.4) % 2], i: 0.55 }]}>
      <Par><Room night /><g filter="url(#sh)"><rect x={178} y={110} width={84} height={96} fill="#4a301e" /></g><rect x={185} y={117} width={70} height={82} fill={["#1a2752", "#d9763a"][Math.floor(t * 2.4) % 2]} /><path d="M220 117 V199 M185 158 H255" stroke="#4a301e" strokeWidth="4" /><g transform="translate(66 160)" filter="url(#sh)"><rect x={-32} y={-40} width={64} height={80} fill="#e6d8b2" /><rect x={-32} y={-40} width={64} height={17} fill="#a8433a" /></g><Tx x={66} y={174} s={30} w={900} c="#2a1a10">{String(Math.max(1, n))}</Tx><Tx x={66} y={190} s={10} w={800} c="#2a1a10">tahun</Tx><Mbah x={92} y={446} s={1.05} eyes="half" brow="sad" mouth="flat" look={[4, 2]} head={6 + k * 3} la={[-20, -60]} ra={[20, 60]} /><g filter="url(#sh)"><rect x={150} y={340} width={104} height={9} fill="#8f6239" /><rect x={158} y={349} width={8} height={86} fill="#5a351e" /><rect x={238} y={349} width={8} height={86} fill="#5a351e" /></g><Telp x={180} y={340} s={0.9} /><Bingkai id="d2" x={228} y={308} s={0.6} r={3}><Dimas hidup x={0} y={150} s={0.95} eyes="happy" mouth="smile" /></Bingkai></Par>
    </Panggung>
  );
};
