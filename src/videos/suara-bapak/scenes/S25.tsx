import React from "react";
import { Door, Ibu, Par, Room, ramp, useShot } from "../../pasar-surup/kit";
import { API, Arga, Bapak, Panggung, SENJA } from "../cahaya";

export const S25: React.FC = () => {
  const { t, q, line } = useShot(); const d = line(1).a - 0.2; const kn = [line(1).b - 0.35, line(1).b + 0.1, line(1).b + 0.5]; const hit = kn.some((k) => t > k && t < k + 0.1);
  if (t < d) return (
    <Panggung amb="#6b5a50" bloom={0.26} from={[135, 262, 1.06]} to={[135, 254, 1.14]} sinar={[{ x: 120, y: 200, r: 330, c: "#ffd9a0", i: 0.95 }]}>
      <Par><Room /><Door open={0} /><Arga x={156} y={420} s={1.06} selimut eyes="closed" head={-6} mouth="smile" /><Ibu x={100} y={428} s={1.06} eyes="closed" brow="sad" mouth="smile" head={7} ra={[-62, -86]} /></Par>
    </Panggung>
  );
  const u = t - d;
  return (
    <Panggung amb="#150f1c" bloom={0.4} shake={hit ? 4 : 0} from={[135, 250, 1]} to={[135, 262, 1.02]} sinar={[{ x: 135, y: 384, r: 130, c: API, i: ramp(u, 1.1, 1.7), sy: 0.45, fl: 0.2 }, { x: 26, y: 200, r: 150, c: SENJA, i: 0.7 - ramp(u, 0, 2) * 0.5 }, { x: 135, y: 230, r: 200, c: "#8573c4", i: 0.75 }]}>
      <Par><g transform={`translate(${(135 * -(1 + u * 0.05)) + 135} ${240 * -(u * 0.05)}) scale(${1 + u * 0.05})`}><Room night /><g transform={hit ? "translate(1.5 0)" : undefined}><Door open={0} /></g><circle cx={182} cy={262} r={5} fill="#c9993c" filter="url(#sh)" /><rect x={78} y={371} width={114} height={4} fill="#ffb04a" opacity={ramp(u, 1.1, 1.7)} />
        <g filter="url(#sh)"><rect x={10} y={150} width={42} height={74} fill="#6b4126" /><rect x={15} y={155} width={32} height={64} fill="#d9602a" /><path d="M31 155 V219 M15 187 H47" stroke="#6b4126" strokeWidth="3" /></g>
        <g filter="url(#sh)"><rect x={216} y={140} width={44} height={56} fill="#4a2c19" /></g><svg x={220} y={144} width={36} height={48} viewBox="95 -20 80 106"><rect x={95} y={-20} width={80} height={106} fill="#8d9a86" /><Bapak x={135} y={212} shadow={false} noBlink mouth="smile" /></svg></g></Par>
    </Panggung>
  );
};
