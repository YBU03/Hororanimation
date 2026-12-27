import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LALU, RatnaKecil, YogaKecil, Harun, Cucian } from "../tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const c = line(0).a + 3.35;
  if (t < c) return (
    <Panggung amb="#4a2a20" bloom={0.42} from={[135, 262, 1.04]} to={[135, 256, 1.18]} sinar={[{ x: 135, y: 250, r: 210, c: LALU, i: 1 }, { x: 135, y: 430, r: 180, c: LALU, i: 0.6 }]}>
      <Par><rect x={-250} y={-250} width={800} height={640} fill="#7a4e34" />{Array.from({ length: 27 }, (_, i) => <path key={i} d={`M${-230 + i * 30} -250 V390`} stroke="#0003" strokeWidth="2" />)}<g filter="url(#sh)"><rect x={72} y={106} width={126} height={286} fill="#3c2114" /></g><rect x={82} y={116} width={106} height={276} fill="#ffc06a" /><circle cx={150} cy={190} r={26} fill="#fff0c0" /><path d="M82 330 Q130 314 188 330 V392 H82Z" fill="#a85a2a" /><path d="M-250 390 H550 V760 H-250Z" fill="#5a3522" /><path d="M82 392 H188 L240 560 H30Z" fill="#ffb45a" opacity=".5" /></Par>
      <Par><g style={{ filter: "brightness(0.12)" }}><Harun back x={136} y={398} s={1.12} shadow={false} la={[8, 6]} ra={[-8, -6]} /></g><path d="M124 430 L152 426 L150 436 L126 440Z M160 440 L186 432 L186 442 L163 450Z" fill="#2a1a12" /></Par><Par d={1.2}><RatnaKecil back x={54} y={482} s={0.98} ra={[-30, -10]} head={8} /><YogaKecil back x={216} y={478} s={0.84} la={[20, 10]} head={-8} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#7a5a44" bloom={0.42} from={[135, 258, 1.06]} to={[135, 240, 1.2]} ease={() => (t - c) / 2.3} sinar={[{ x: 150, y: 220, r: 260, c: "#ffdca0", i: 1 }]}>
      <Par d={0.8}><Cucian buka={0.94} rak={false} busa={1} /></Par><Par><Harun x={150} y={496} s={1.4} eyes="happy" mouth="smile" head={osc(t, 0.7, 4)} la={[30, -70]} ra={[-30, 70]} /></Par>
    </Panggung>
  );
};
