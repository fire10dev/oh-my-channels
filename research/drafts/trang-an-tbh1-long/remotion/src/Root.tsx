import { Composition, Still } from "remotion";
import { TbhLong, FPS, totalFrames } from "./Long";
import { ThumbA, ThumbB } from "./Thumb";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Long" component={TbhLong} durationInFrames={totalFrames} fps={FPS} width={1920} height={1080} />
    <Still id="ThumbA" component={ThumbA} width={1920} height={1080} />
    <Still id="ThumbB" component={ThumbB} width={1920} height={1080} />
  </>
);
