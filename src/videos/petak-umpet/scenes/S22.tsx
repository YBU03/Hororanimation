import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, RACUN, Kamar } from "../tokoh";

export const S22: React.FC = () => {
  const { t } = useShot(); const K = [0.15, 0.5, 0.85]; const u = K.some((x) => t > x && t < x + 0.13);
  return (
    <Panggung amb="#121a34" bloom={0.38} shake={u ? 4 : 0.2} from={[90, 232, 1.24]} to={[62, 180, 2.0]} sinar={[{ x: 60, y: 168, r: 130, c: BULAN, i: 0.95 }, { x: 176, y: 250, r: 120, c: RACUN, i: 0.4 }]}>
      <Par><Kamar jendela={<><g transform={`translate(${44} ${u ? 199 : 204}) scale(${u ? 0.4 : 0.37}) translate(-140 -290)`}><path filter="url(#cut)" d="M112 480 L118 330 Q108 306 116 286 L112 250 Q117 242 123 249 L127 278 L128 238 Q134 231 140 238 L141 276 L147 244 Q153 238 158 246 L154 284 L164 268 Q172 266 172 275 L160 312 Q158 326 152 334 L160 480Z" fill="#a87850" /></g></>} /></Par>
    </Panggung>
  );
};
