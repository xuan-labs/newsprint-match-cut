import React from "react";
import { registerRoot, Composition } from "remotion";
import { Match } from "./Match";
import { World } from "./World";
const Root = () => (
  <>
    <Composition
      id="HeadlineLock"
      component={Match}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={180}
      defaultProps={{ keyword: "AI Agents" }}
    />
    <Composition
      id="WorldModel"
      component={World}
      width={1080}
      height={1920}
      fps={50}
      durationInFrames={95}
    />
  </>
);
registerRoot(Root);
