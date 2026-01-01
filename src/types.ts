export type TransitionType = 'fade' | 'slide' | 'dissolve' | 'morph';

export interface PoemPage {
  id: number;
  lines: string[];
  transition: TransitionType;
  special?: 'enunciation' | 'polyrhythmic' | 'incantation' | 'elongation';
  audioTrigger?: 'click' | 'tone' | 'sweep' | 'pulse' | 'drone' | 'breath';
  typographyStyle?: 'centered' | 'scattered' | 'rhythmic' | 'floating';
}
