import { Composition, Still } from "remotion";
import { Profil } from "./branding/Profil";
import { PasarSurup } from "./videos/pasar-surup/PasarSurup";
import { SuaraBapak } from "./videos/suara-bapak/SuaraBapak";
import { DURASI as DURASI_SB } from "./videos/suara-bapak/timeline";
import { AbsenMaghrib } from "./videos/absen-maghrib/AbsenMaghrib";
import { DURASI as DURASI_AM } from "./videos/absen-maghrib/timeline";
import { WarungAlas1 } from "./videos/warung-alas-1/WarungAlas1";
import { DURASI as DURASI_W1 } from "./videos/warung-alas-1/timeline";
import { WarungAlas2 } from "./videos/warung-alas-2/WarungAlas2";
import { DURASI as DURASI_W2 } from "./videos/warung-alas-2/timeline";
import { WarungAlas3 } from "./videos/warung-alas-3/WarungAlas3";
import { DURASI as DURASI_W3 } from "./videos/warung-alas-3/timeline";
import { WarungAlas4 } from "./videos/warung-alas-4/WarungAlas4";
import { DURASI as DURASI_W4 } from "./videos/warung-alas-4/timeline";
import { AngkotTerakhir } from "./videos/angkot-terakhir/AngkotTerakhir";
import { ShiftDua } from "./videos/shift-dua/ShiftDua";
import { PetakUmpet } from "./videos/petak-umpet/PetakUmpet";
import { TerkunciDariDalam } from "./videos/terkunci-dari-dalam/TerkunciDariDalam";
import { DURASI as DURASI_AT } from "./videos/angkot-terakhir/timeline";
import { DURASI as DURASI_SD } from "./videos/shift-dua/timeline";
import { DURASI as DURASI_PU } from "./videos/petak-umpet/timeline";
import { DURASI as DURASI_TD } from "./videos/terkunci-dari-dalam/timeline";
import { DURASI, FPS } from "./videos/pasar-surup/timeline";

export const Root: React.FC = () => (
  <>
    <Composition id="PasarSurup" component={PasarSurup} durationInFrames={DURASI} fps={FPS} width={1080} height={1920} />
    <Composition id="SuaraBapak" component={SuaraBapak} durationInFrames={DURASI_SB} fps={FPS} width={1080} height={1920} />
    <Composition id="AbsenMaghrib" component={AbsenMaghrib} durationInFrames={DURASI_AM} fps={FPS} width={1080} height={1920} />
    <Composition id="WarungAlas1" component={WarungAlas1} durationInFrames={DURASI_W1} fps={FPS} width={1080} height={1920} />
    <Composition id="WarungAlas2" component={WarungAlas2} durationInFrames={DURASI_W2} fps={FPS} width={1080} height={1920} />
    <Composition id="WarungAlas3" component={WarungAlas3} durationInFrames={DURASI_W3} fps={FPS} width={1080} height={1920} />
    <Composition id="WarungAlas4" component={WarungAlas4} durationInFrames={DURASI_W4} fps={FPS} width={1080} height={1920} />
    <Composition id="AngkotTerakhir" component={AngkotTerakhir} durationInFrames={DURASI_AT} fps={FPS} width={1080} height={1920} />
    <Composition id="ShiftDua" component={ShiftDua} durationInFrames={DURASI_SD} fps={FPS} width={1080} height={1920} />
    <Composition id="PetakUmpet" component={PetakUmpet} durationInFrames={DURASI_PU} fps={FPS} width={1080} height={1920} />
    <Composition id="TerkunciDariDalam" component={TerkunciDariDalam} durationInFrames={DURASI_TD} fps={FPS} width={1080} height={1920} />
    {[1, 2, 3].map((v) => (
      <Still key={v} id={`Profil${v}`} component={Profil} defaultProps={{ v }} width={1080} height={1080} />
    ))}
  </>
);
