export interface Learning {
  id: string;
  sutra: string;
}

export interface Card {
  id: string;
  topic: string;
  theme: ThemeName;
  learnings: Learning[];
  createdAt: string;
  updatedReflection?: string;
}

export type ThemeName =
  | 'Bhagavad Gita'
  | 'Sant Sarita'
  | 'Lao Tzu'
  | 'Sisyphus'
  | 'Plain';