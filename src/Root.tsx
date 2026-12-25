import { Composition, Still } from "remotion";
import { Profil } from "./branding/Profil";
import { PasarSurup } from "./videos/pasar-surup/PasarSurup";
import { SuaraBapak } from "./videos/suara-bapak/SuaraBapak";
import { DURASI as DURASI_SB } from "./videos/suara-bapak/timeline";
import { AbsenMaghrib } from "./videos/absen-maghrib/AbsenMaghrib";
import { DURASI as DURASI_AM } from "./videos/absen-maghrib/timeline";
import { DURASI, FPS } from "./videos/pasar-surup/timeline";

export const Root: React.FC = () => (
  <>
    <Composition id="PasarSurup" component={PasarSurup} durationInFrames={DURASI} fps={FPS} width={1080} height={1920} />
    <Composition id="SuaraBapak" component={SuaraBapak} durationInFrames={DURASI_SB} fps={FPS} width={1080} height={1920} />
    <Composition id="AbsenMaghrib" component={AbsenMaghrib} durationInFrames={DURASI_AM} fps={FPS} width={1080} height={1920} />
    {[1, 2, 3].map((v) => (
      <Still key={v} id={`Profil${v}`} component={Profil} defaultProps={{ v }} width={1080} height={1080} />
    ))}
  </>
);
