import React from "react";
import { Fog, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan, Lampu, PUCAT, Pocong } from "../tokoh";

export const S18: React.FC = () => {
  const { t, line } = useShot(); const T = [line(0).a + 0.75, line(0).a + 1.75, line(0).b - 0.15, line(0).b + 0.4]; const n = T.filter((x) => t > x).length; const off = T.some((x) => t > x - 0.16 && t < x); const g = off ? 0 : 1; const s = [0.5, 0.78, 1.15, 1.7, 2.5][n]; const y = [404, 430, 468, 536, 654][n];
  return (
    <Panggung amb={off ? "#05070f" : "#10172f"} bloom={0.4} shake={n > 2 ? 4 : n} from={[135, 256, 1.02]} to={[135, 250, 1.1]} sinar={[{ x: 135, y: 130, r: 300, c: BOHLAM, i: 0.7 * g, fl: 0.25 }, { x: 135, y: 330, r: 230, c: PUCAT, i: 0.65 * g }]} depan={<Fog y={450} o={0.2} c="#8ea0d8" alas />}>
      <Hutan jalan /><Par><g opacity={off ? 0.12 : 1}>{[[-1.05, 0], [1.05, 1], [-0.52, 2], [0.52, 3], [0, 4]].map(([k, i]) => <Pocong key={i} x={135 + k * 118 * s * 0.92} y={y + (i > 3 ? 14 * s : i > 1 ? 4 : -8 * s)} s={s * (i > 3 ? 1.06 : 0.94)} seed={"m" + i + n} head={[-9, 8, 6, -5, n * 3][i]} talk={n > 3 ? 0.9 : 0} />)}</g><Lampu x={135} y={n > 3 ? 40 : 108} s={1} on={g} r={osc(t, 0.7, 8)} /></Par>
    </Panggung>
  );
};
