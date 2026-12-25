import React from "react";
import { random } from "remotion";
import { Ground, Hills, Par, Sky, osc, useShot } from "../../pasar-surup/kit";
import { API, Arga, Bapak, Panggung } from "../cahaya";

export const S05: React.FC = () => {
  const { q } = useShot(); const f = osc(q, 0.5, 4);
  return (
    <Panggung amb="#151a38" bloom={0.42} from={[135, 262, 1.02]} to={[132, 292, 1.24]} sinar={[{ x: 136, y: 398, r: 215, c: API, i: 1, fl: 0.16 }, { x: 136, y: 404, r: 80, c: "#ffe0a0", i: 1, fl: 0.2 }]}>
      <Par d={0.1}><Sky m="night" />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random("s" + i) * 290 - 10} cy={random("t" + i) * 210} r={0.5 + random("u" + i)} fill="#fff" />)}</Par><Hills m="night" />
      <Par d={0.8}><Ground m="dusk" y={352} /><g filter="url(#cut)"><path d="M150 366 L214 246 L300 366Z" fill="#b06a35" /><path d="M214 246 L200 366 H236Z" fill="#5a3016" /></g></Par>
      <Par><Bapak x={78} y={432} s={0.98} eyes="happy" mouth="smile" head={7} look={[2, 2]} ra={[-30, -44]} ll={[34, -58]} rl={[-28, 52]} /><Arga kecil x={196} y={436} s={0.62} mouth="smile" look={[-3, -2]} head={-7} hair="short" ll={[34, -58]} rl={[-28, 52]} />
        <g filter="url(#sh)"><path d="M108 444 L164 430 L166 437 L112 451Z M110 431 L164 445 L162 452 L108 438Z" fill="#4a2c18" /></g><path d={`M118 436 Q108 412 ${128 + f} 392 Q132 404 ${138 + f} 378 Q146 402 154 396 Q164 418 152 437Z`} fill="#ff8a24" /><path d={`M126 436 Q122 420 ${136 + f * 0.6} 402 Q148 420 144 437Z`} fill="#ffe08a" />
        {Array.from({ length: 9 }, (_, i) => { const k = (q * 0.5 + i / 9) % 1; return <circle key={i} cx={136 + osc(q, 1.4, 12, i * 0.3) + (i - 4) * 4} cy={390 - k * 150} r={1.5 * (1 - k)} fill="#ffc46a" />; })}</Par>
    </Panggung>
  );
};
