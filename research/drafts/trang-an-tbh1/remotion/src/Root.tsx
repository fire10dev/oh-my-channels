import { Composition } from "remotion";
import { TbhShort, FPS, totalFrames } from "./TbhShort";

export const RemotionRoot: React.FC = () => {
  return <Composition id="TbhShort" component={TbhShort} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} />;
};
