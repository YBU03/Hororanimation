import React from "react";
import { Fog, Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bangku, Bayangan, PUCAT, Pocong, Pojok } from "../../warung-alas-1/tokoh";
import { Ayu } from "../../warung-alas-2/tokoh";

export const S17: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a; const T = [a + 0.5, a + 1.0, a + 1.5, a + 1.95, a + 2.4]; const off = T.some((x) => t > x - 0.09 && t < x); const g = off ? 0.05 : 1;
  return (
    <Panggung amb={off ? "#07070d" : "#1a1c34"} bloom={0.34} from={[135, 262, 1.02]} to={[135, 268, 1.16]} sinar={[{ x: 100, y: 150, r: 250, c: BOHLAM, i: 0.6 * g, fl: 0.2 }, { x: 170, y: 320, r: 240, c: PUCAT, i: 0.6 * g }]} depan={<Fog y={470} o={0.24} c="#8ea0d8" alas />}>
      <Par><Pojok /><Bangku x={135} y={396} w={240} />
        {t > T[0] && <Pocong x={40} y={446} s={0.76} gelap={0.7} head={-4} />}{t > T[1] && <Ayu x={96} y={446} s={0.8} gelap={0.75} />}{t > T[2] && <Pocong x={150} y={446} s={0.8} seed="p2" gelap={0.7} head={5} />}{t > T[3] && <Bayangan x={196} y={440} s={0.76} mata={0.8} />}{t > T[4] && <Bayangan x={244} y={440} s={0.82} mata={0.8} />}</Par>
    </Panggung>
  );
};
