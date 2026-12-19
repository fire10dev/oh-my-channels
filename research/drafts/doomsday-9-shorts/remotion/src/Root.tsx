import React from "react";
import { Composition } from "remotion";
import { Short, FPS, ShortData } from "./Short";
import data from "../public/data.json";

const all = data as unknown as Record<string, ShortData>;

export const RemotionRoot: React.FC = () => (
  <>
    {Object.values(all).sort((a, b) => a.id.localeCompare(b.id)).map((d) => (
      <Composition key={d.id} id={d.id} component={Short} defaultProps={{ data: d }} durationInFrames={Math.ceil(d.duration * FPS)} fps={FPS} width={1080} height={1920} />
    ))}
  </>
);
