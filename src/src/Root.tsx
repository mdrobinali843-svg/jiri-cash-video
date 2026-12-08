import React from 'react';
import { Composition } from 'remotion';
import { JiriCashVideo } from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="JiriCashTutorial"
      component={JiriCashVideo}
      durationInFrames={450}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
