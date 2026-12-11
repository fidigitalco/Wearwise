import React from 'react';
import { Composition, Still } from 'remotion';
import {
  AboutStory, HighlightCover, PremiumStory, SearchStory, StyleStory, STORY_TOTAL, type CoverKind, type StoryProps,
} from './Stories';

const STORIES = [
  { id: 'StoryAbout', component: AboutStory },
  { id: 'StorySearch', component: SearchStory },
  { id: 'StoryStyle', component: StyleStory },
  { id: 'StoryPremium', component: PremiumStory },
] as const;

const COVERS: CoverKind[] = ['about', 'search', 'style', 'premium'];

export const RemotionRoot: React.FC = () => (
  <>
    {STORIES.map((s) => (
      <Composition key={s.id} id={s.id} component={s.component} durationInFrames={STORY_TOTAL} fps={30}
        width={1080} height={1920} defaultProps={{ lang: 'az' } as StoryProps} />
    ))}
    {COVERS.map((k) => (
      <Still key={k} id={`Cover-${k}`} component={HighlightCover} width={1080} height={1920} defaultProps={{ kind: k }} />
    ))}
  </>
);
