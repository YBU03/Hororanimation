import React from "react";
import { Ibu, Par, Room, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, SENJA } from "../../warung-alas-1/tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const k = ramp(t, b, b + 1.6); const d = ramp(t, b + 1.2, b + 2.8);
  return (
    <Panggung amb="#352833" bloom={0.34} from={[135, 262, 1.02]} to={[135, 274, 1.2]} sinar={[{ x: 230, y: 170, r: 260, c: SENJA, i: 0.85 - k * 0.3 }, { x: 80, y: 380, r: 210, c: BOHLAM, i: 0.85, fl: 0.05 }]}>
      <Par d={0.6}><Room /></Par><Par><Ibu x={135} y={584} s={1.95} eyes={k > 0.4 ? "half" : "open"} noBlink brow="sad" mouth="sad" look={[0, 1 + k * 2.6]} head={2 + k * 5} />{d > 0 && <path d={`M115 ${248 + d * 34} q-4 7 0 10 q5 -2 0 -10Z`} fill="#d8ecf6" opacity={0.95} />}
        <g transform={`translate(135 ${440 - k * 16}) rotate(-4)`}><g filter="url(#sh)"><rect x={-44} y={-52} width={88} height={104} fill="#8a5c36" /><rect x={-36} y={-44} width={72} height={88} fill="#d9c79a" /></g><clipPath id="fb"><rect x={-36} y={-44} width={72} height={88} /></clipPath><g clipPath="url(#fb)"><Bagas handuk={false} x={0} y={150} s={0.95} eyes="happy" mouth="smile" /></g></g><g filter="url(#cut)" transform={`translate(0 ${-k * 16})`}><path d="M78 474 Q72 448 90 444 Q106 446 104 462 L102 484 Q86 490 78 474Z" fill="#a87048" /><path d="M192 474 Q198 448 180 444 Q164 446 166 462 L168 484 Q184 490 192 474Z" fill="#a87048" /></g></Par>
    </Panggung>
  );
};
