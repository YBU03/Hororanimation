import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BULAN, Teras } from "../tokoh";

export const S30: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.9, line(0).b);
  return (
    <Panggung amb="#20223e" bloom={0.4} from={[90, 262, 1.3]} to={[86, 300, 1.62]} sinar={[{ x: 86, y: 270, r: 170, c: BULAN, i: 0.75 }, { x: 86, y: 408, r: 90, c: BOHLAM, i: 0.95, fl: 0.05 }]}>
      <Par><Teras buka={0} /><rect x={43} y={398} width={86} height={7} fill="#ffd79a" />{[70, 92].map((x) => <rect key={x} x={x - 6 + (1 - k) * 34} y={398} width={12} height={7} fill="#1a0e0a" />)}</Par>
    </Panggung>
  );
};
