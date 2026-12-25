import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Hutan } from "../../warung-alas-1/tokoh";
import { AYU, Ayu, Meja } from "../tokoh";

export const S12: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#1a1830" bloom={0.34} from={[135, 252, 1.04]} to={[150, 244, 1.18]} sinar={[{ x: 60, y: 160, r: 230, c: BOHLAM, i: 0.8, fl: 0.06 }, { x: 210, y: 240, r: 190, c: AYU, i: 0.75 }]}>
      <Hutan /><Par><Ayu x={176} y={546} s={1.7} talk={talk("Perempuan")} look={[-2, 0.4]} head={-4 + osc(t, 2, 2)} /><Meja y={398} /></Par><Par d={1.3}><Bagas back x={36} y={640} s={1.9} head={4} /></Par>
    </Panggung>
  );
};
