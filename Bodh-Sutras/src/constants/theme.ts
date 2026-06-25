import type { ThemeName } from '../types/card';

export interface Theme {
  name: ThemeName;
  bg: string;
  border: string;
  tag: { bg: string; color: string };
  dot: string;
  save: { bg: string; color: string };
  motif: string;
}

export const Themes: Record<ThemeName, Theme> = {
  'Bhagavad Gita': {
    name: 'Bhagavad Gita',
    bg: 'linear-gradient(135deg,#FFF8E7,#FDECC0)',
    border: '#E8C96A',
    tag: { bg: '#FDF0C0', color: '#8B6914' },
    dot: '#C9960A',
    save: { bg: '#8B6914', color: '#FFF8E7' },
    motif: '🪷'
  },
  'Sant Sarita': {
    name: 'Sant Sarita',
    bg: 'linear-gradient(135deg,#EEF0FF,#D8DCFF)',
    border: '#8B90D8',
    tag: { bg: '#D8DCFF', color: '#3A3D8F' },
    dot: '#5358C8',
    save: { bg: '#3A3D8F', color: '#EEF0FF' },
    motif: '🎶'
  },
  'Lao Tzu': {
    name: 'Lao Tzu',
    bg: 'linear-gradient(135deg,#EEF5EE,#C8DFC8)',
    border: '#7AAB7A',
    tag: { bg: '#C8DFC8', color: '#2D5A2D' },
    dot: '#3D7A3D',
    save: { bg: '#2D5A2D', color: '#EEF5EE' },
    motif: '☯'
  },
  'Sisyphus': {
    name: 'Sisyphus',
    bg: 'linear-gradient(135deg,#F5F0EC,#E0D5C8)',
    border: '#A08060',
    tag: { bg: '#E0D5C8', color: '#5A3E28' },
    dot: '#8B6040',
    save: { bg: '#5A3E28', color: '#F5F0EC' },
    motif: '🪨'
  },
  'Plain': {
    name: 'Plain',
    bg: 'var(--color-background-primary)',
    border: 'var(--color-border-tertiary)',
    tag: { bg: '#EEEDFE', color: '#3C3489' },
    dot: '#7F77DD',
    save: { bg: '#534AB7', color: '#EEEDFE' },
    motif: ''
  }
};