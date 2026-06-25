import type { Card } from '../types/card';
import { getCards } from './storage';

export function getTodayCard(): Card | null {
  const cards = getCards();
  if (cards.length === 0) return null;

  const today = new Date();
  const older = cards.filter(c => {
    const created = new Date(c.createdAt);
    const diff = (today.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 7;
  });

  const pool = older.length > 0 ? older : cards;
  const index = today.getDate() % pool.length;
  return pool[index];
}