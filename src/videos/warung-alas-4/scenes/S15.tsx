import React from "react";
import { Ibu, Par, Room, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Gelas, SENJA } from "../../warung-alas-1/tokoh";

export const S15: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#4a3038" bloom={0.32} from={[135, 262, 1.02]} to={[146, 262, 1.12]} sinar={[{ x: 200, y: 200, r: 230, c: SENJA, i: 0.95 }, { x: 60, y: 270, r: 190, c: BOHLAM, i: 0.7, fl: 0.05 }]}>
      <Par><Room /><g filter="url(#sh)"><rect x={148} y={116} width={104} height={126} fill="#4a301e" /></g><rect x={156} y={124} width={88} height={110} fill="#e8823e" /><circle cx={212} cy={206} r={13} fill="#ffd98a" /><path d="M156 218 Q190 196 244 222 V234 H156Z" fill="#5a2c22" /><path d="M200 124 V234 M156 178 H244" stroke="#4a301e" strokeWidth="5" /><Ibu x={98} y={440} s={1.08} brow="sad" mouth="flat" look={[4, -1]} head={5} la={[-24, -70]} ra={[24, 70]} /><g filter="url(#sh)"><rect x={164} y={372} width={86} height={9} fill="#8f6239" /><rect x={172} y={381} width={7} height={52} fill="#5a351e" /><rect x={236} y={381} width={7} height={52} fill="#5a351e" /></g><Gelas x={188} y={371} s={0.9} uap={0.8} /><Gelas x={224} y={371} s={0.9} /></Par>
    </Panggung>
  );
};
