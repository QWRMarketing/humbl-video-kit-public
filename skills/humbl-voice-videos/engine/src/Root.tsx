import React from 'react';
import {Composition} from 'remotion';
import {Reel, W, H} from './Reel';
import type {Plan} from './types';

const EMPTY: Plan = {fps: 30, duration: 3, lines: [], scenes: [], endCard: 1};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel as unknown as React.FC<Record<string, unknown>>}
    width={W}
    height={H}
    fps={30}
    durationInFrames={90}
    defaultProps={{plan: EMPTY}}
    calculateMetadata={({props}) => {
      const plan = (props as {plan: Plan}).plan;
      return {durationInFrames: Math.ceil(plan.duration * plan.fps), fps: plan.fps};
    }}
  />
);
