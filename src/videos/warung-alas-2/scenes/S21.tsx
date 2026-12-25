import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { Handuk, Meja, Teko } from "../tokoh";

export const S21: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).b - 0.8, line(0).b);
  return (
    <Panggung amb="#2c2430" bloom={0.3} from={[135, 252, 1.02]} to={[128, 244, 1.18]} sinar={[{ x: 130, y: 150, r: 290, c: BOHLAM, i: 1, fl: 0.05 }, { x: 260, y: 350, r: 150, c: ALAS, i: 0.4 }]}>
      <Par d={0.7}><Pojok /></Par><Par><Bagas handuk={false} x={92} y={578} s={1.85} eyes={k > 0.4 ? "half" : "closed"} noBlink brow="sad" mouth="flat" look={[3, 1]} head={2 + k * 5} /><Meja y={398} /><g transform="translate(212 400) scale(.86)"><Teko x={0} y={0} /><Handuk x={0} y={4} s={0.98} /></g></Par>
    </Panggung>
  );
};
