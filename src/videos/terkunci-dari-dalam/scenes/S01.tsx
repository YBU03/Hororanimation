import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { TKP, Harun, Kursi, Selot, Cucian } from "../tokoh";

export const S01: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 3.2, 5); const g = Math.max(0, Math.sin((t - 4.6) * 4)) * (t > 4.6 ? 0.8 : 0);
  return (
    <Panggung amb="#24343f" bloom={0.34} from={[138, 306, 1.22]} to={[176, 196, 1.95]} ease={() => k} sinar={[{ x: 140, y: 300, r: 210, c: TKP, i: 0.95 - k * 0.35 }, { x: 186, y: 184, r: 90, c: "#eaf6ff", i: 0.25 + k * 0.7 + g * 0.2 }]}>
      <Par><Cucian motor={false} /><Selot x={176} y={186} s={0.62} /><Kursi id="s1" x={118} y={446} s={1}><Harun x={0} y={0} shadow={false} noBlink eyes="closed" mouth="flat" lean={3} head={22} la={[10, 4]} ra={[-10, -4]} hold={<path d="M-9 4 L8 2 L10 22 L2 19 L-7 24Z" fill="#f2ead2" />} /></Kursi></Par>
    </Panggung>
  );
};
