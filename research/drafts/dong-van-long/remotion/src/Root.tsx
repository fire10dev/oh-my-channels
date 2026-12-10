import { Composition, Still } from "remotion";
import { FPS, makeLong, totalFrames } from "./engine";
import { SCENES } from "./Scenes";
import { ThumbA, ThumbB } from "./Thumb";

const Long = makeLong(SCENES);
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Long" component={Long} durationInFrames={totalFrames} fps={FPS} width={1920} height={1080} />
      <Still id="ThumbA" component={ThumbA} width={1280} height={720} />
      <Still id="ThumbB" component={ThumbB} width={1280} height={720} />
    </>
  );
};
