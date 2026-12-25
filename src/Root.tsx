import { Composition } from "remotion";
import { PasarSurup } from "./videos/pasar-surup/PasarSurup";
import { DURASI, FPS } from "./videos/pasar-surup/timeline";

export const Root: React.FC = () => (
  <Composition id="PasarSurup" component={PasarSurup} durationInFrames={DURASI} fps={FPS} width={1080} height={1920} />
);
