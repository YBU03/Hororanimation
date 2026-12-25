import React from "react";
import { Ibu, Par, Room, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { Dimas, MATI, Rani } from "../tokoh";

export const S21: React.FC = () => {
  const { t, dur } = useShot(); const k = ramp(t, 1.4, dur - 0.4);
  return (
    <Panggung amb="#2e2630" bloom={0.4} from={[135, 262, 1.02]} to={[135, 254, 1.14]} sinar={[{ x: 120, y: 300, r: 250, c: BOHLAM, i: 1, fl: 0.04 }, { x: 206, y: 150, r: 110, c: MATI, i: 0.8 * (1 - k) }]}>
      <Par d={0.8}><Room night /><g filter="url(#sh)"><rect x={148} y={72} width={116} height={132} fill="#4a301e" /></g><rect x={156} y={80} width={100} height={116} fill="#1a2752" /><clipPath id="jj"><rect x={156} y={80} width={100} height={116} /></clipPath><g clipPath="url(#jj)" opacity={1 - k}><Dimas x={206} y={290} s={0.95} eyes="happy" mouth="smile" head={4} /></g><path d="M206 80 V196 M156 138 H256" stroke="#4a301e" strokeWidth="5" opacity=".9" /></Par><Par><Ibu x={94} y={590} s={1.6} eyes="closed" noBlink mouth="smile" head={9} /><Rani x={172} y={606} s={1.52} eyes="closed" noBlink mouth="smile" brow="sad" head={-15} /></Par>
    </Panggung>
  );
};
