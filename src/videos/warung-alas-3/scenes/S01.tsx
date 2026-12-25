import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bangku } from "../../warung-alas-1/tokoh";
import { BARA, Asap, Besar } from "../../warung-alas-2/tokoh";

export const S01: React.FC = () => {
  const { t } = useShot(); const h = t < 0.22 ? 1 : 0;
  return (
    <Panggung amb="#1c0f10" bloom={0.36} shake={h ? 9 : 1} from={[135, 214, 1.22]} to={[135, 250, 1.02]} sinar={[{ x: 135, y: 210, r: 300, c: BARA, i: 1, fl: 0.16 }, { x: 60, y: 440, r: 190, c: BOHLAM, i: 0.8 }]} depan={<Asap x={220} y={500} o={0.2} />}>
      <Par d={0.8}><rect x={-200} y={-200} width={680} height={900} fill="#b3512a" /><Besar x={135} y={372} s={1.12} /></Par>
      <Par><path fillRule="evenodd" d="M-300 -300 H600 V800 H-300Z M34 74 V446 H236 V74Z" fill="#4a301e" /><rect x={24} y={64} width={222} height={12} fill="#2f1c10" /></Par><Par d={1.2}><Bangku x={190} y={452} w={52} /><Bagas handuk={false} back x={92} y={520} s={0.9} head={-6} /></Par>
    </Panggung>
  );
};
