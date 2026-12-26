import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, Mesin, NEON, Pabrik, Pekerja, Wati } from "../tokoh";

export const S21: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a; const m = (i: number) => (t > a + 0.2 + i * 0.34 ? 0 : 1); const j = t > a + 0.2 ? 0 : 1;
  return (
    <Panggung amb={t > a + 1.3 ? "#141c26" : "#2a383e"} bloom={0.38} shake={0.5} from={[135, 262, 1.02]} to={[135, 250, 1.16]} sinar={[-52, 60, 172, 284].map((x, i) => ({ x, y: 180, r: 170, c: NEON, i: 0.85 * m(i) })).concat([{ x: 226, y: 290, r: 120, c: DINGIN, i: t > a + 1.3 ? 0.9 : 0.1 }])}>
      <Par><Pabrik jalan={j} nyala={m} jam={8.1} />{t > a + 1.3 && <Wati pucat x={228} y={378} s={0.72} eyes="open" head={0} />}{[-10, 92].map((x, i) => <Pekerja key={x} v={i * 2} back x={x} y={470} s={1.15} head={osc(t, 0.7, 3, i * 0.4)} />)}<Mesin x={36} y={430} s={1.1} jalan={j} lampu={j} /><Mesin x={190} y={430} s={1.1} jalan={j} lampu={j} kain="#5f8a6a" /></Par>
    </Panggung>
  );
};
