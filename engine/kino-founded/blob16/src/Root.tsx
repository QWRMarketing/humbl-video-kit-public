import React from "react";
import { Composition } from "remotion";
import App from "./App";

export const Root = () => <Composition id="Reel" component={App} width={1920} height={1080} fps={24} durationInFrames={1412} />;
