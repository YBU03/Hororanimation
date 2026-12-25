import React from "react";
import { Grass, Ground, Hills, Leaves, Par, Sky, Stage, Stone, Sun, Wall, ramp, useShot } from "../kit";

export const S14: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.5, 1.7);
  const World: React.FC<{ m: "fog" | "dusk" }> = ({ m }) => <><Par d={0.1}><Sky m={m} />{m === "dusk" && <Sun x={64} y={178} />}</Par><Hills m={m} y={300} /><Par d={0.9}><Ground m={m} y={360} /><Wall x0={186} x1={340} y={424} rows={2} seed="h" />{[70, 112, 148, 178].map((x, i) => <Stone key={x} seed={"d" + i} x={x} y={430 + (i % 2) * 14} />)}</Par></>;
  return (
    <Stage mood={k > 0.5 ? "dusk" : "fog"} from={[135, 262, 1.04]} to={[122, 250, 1.12]} tint={k > 0.5 ? 0.2 * k : 0.22 * (1 - k)}>
      <World m="fog" /><clipPath id="wipe"><circle cx={64} cy={178} r={k * 520} /></clipPath><g clipPath="url(#wipe)"><World m="dusk" /></g>
      <Leaves freeze={0.5} /><Par d={1.5}><Grass y={486} c={k > 0.6 ? "#2a120c" : "#46543f"} h={50} n={38} sway={0} /></Par>
    </Stage>
  );
};
