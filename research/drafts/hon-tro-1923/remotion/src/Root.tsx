import { Composition } from "remotion";
import { FPS, makeShort, totalFrames } from "./engine";
import { SCENES } from "./Scenes";

const Short = makeShort(SCENES);
export const RemotionRoot: React.FC = () => {
  return <Composition id="Short" component={Short} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} />;
};
