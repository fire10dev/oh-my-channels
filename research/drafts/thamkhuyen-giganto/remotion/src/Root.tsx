import { Composition } from "remotion";
import { GigaShort, FPS, totalFrames } from "./GigaShort";

export const RemotionRoot: React.FC = () => {
  return <Composition id="GigaShort" component={GigaShort} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} />;
};
