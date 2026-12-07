import { Composition } from "remotion";
import { DongVanShort, FPS, totalFrames } from "./DongVanShort";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DongVanShort"
      component={DongVanShort}
      durationInFrames={totalFrames}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
