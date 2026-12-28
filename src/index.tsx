import React from "react";
import { Composition, registerRoot } from "remotion";
import { MASTER_VIDEO } from "@winplaybox/video-core/core";
import { AiToolShortComposition, AiToolShortSchema, aiToolShortDuration } from "@winplaybox/style-kinetic-explainer";
import { CHANNEL, resolve } from "./channel";

const demo = resolve(1);
const Root: React.FC = () => (
  <Composition
    id={CHANNEL.composition}
    component={AiToolShortComposition}
    schema={AiToolShortSchema}
    width={MASTER_VIDEO.width}
    height={MASTER_VIDEO.height}
    fps={MASTER_VIDEO.fps}
    durationInFrames={aiToolShortDuration(demo)}
    defaultProps={demo}
    calculateMetadata={({ props }) => ({ durationInFrames: aiToolShortDuration(props) })}
  />
);
registerRoot(Root);
