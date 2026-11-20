import React from "react";
import { Composition } from "remotion";
import App from "./App";

export const Root = () => <Composition id="Reel" component={App} width={1080} height={1920} fps={24} durationInFrames={1705} />;
