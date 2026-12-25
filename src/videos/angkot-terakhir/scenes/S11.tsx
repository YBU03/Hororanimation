import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { Arwah, Depan, MATI, Rani } from "../tokoh";

export const S11: React.FC = () => {
  const { t, line } = useShot(); const h = line(1).b - 0.55; const n = t > h; const m = t < line(1).a - 0.2;
  if (n) return (
    <Panggung amb="#121b22" bloom={0.36} shake={t < h + 0.3 ? 9 : 1.4} from={[165, 262, 1.1]} to={[180, 262, 1.36]} sinar={[{ x: 180, y: 260, r: 230, c: MATI, i: 0.95, fl: 0.2 }, { x: 192, y: 390, r: 130, c: MATI, i: 0.7 }]}>
      <Par><Depan laju={2.2} setir={osc(t, 0.7, 34)} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#111a20" bloom={0.34} shake={1} from={[135, 220, 1.02]} to={[135, 214, 1.22]} sinar={[{ x: 135, y: 200, r: 230, c: MATI, i: 0.95, fl: 0.1 }]}>
      <Par d={0.6}><rect x={-250} y={-250} width={800} height={900} fill="#131d3e" />{[0, 1, 2, 3, 4, 5].map((i) => <Pohon key={i} x={((i * 90 + t * 60) % 520) - 120} w={20} c="#070c1e" seed={"k" + i} />)}</Par><Par><rect x={129} y={-100} width={12} height={200} fill="#12161a" /><g filter="url(#sh)"><rect x={4} y={96} width={262} height={186} rx={26} fill="#12161a" /></g><clipPath id="sp"><rect x={14} y={106} width={242} height={166} rx={18} /></clipPath><g clipPath="url(#sp)"><rect x={0} y={90} width={280} height={200} fill="#4f7470" /><rect x={0} y={90} width={280} height={34} fill="#37524f" />{m ? <><Arwah v={0} x={36} y={376} s={1} head={8} /><Arwah v={2} x={240} y={376} s={1} head={-8} /><Rani x={138} y={394} s={1.15} eyes="wide" noBlink brow="sad" mouth="open" look={[0, -1]} /></> : <><rect x={92} y={186} width={92} height={130} rx={16} fill="#6e3a34" /><rect x={112} y={148} width={52} height={36} rx={10} fill="#83463e" /><path d="M100 200 L170 300 M176 200 L118 300" stroke="#1b2424" strokeWidth="5" opacity=".7" /></>}<path d="M20 110 L90 110 L30 270 H-20Z" fill="#fff" opacity=".08" /></g></Par>
    </Panggung>
  );
};
