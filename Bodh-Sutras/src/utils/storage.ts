import type { Card } from '../types/card';

const KEY = 'learning_cards';

export function getCards(): Card[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveCard(card: Card): void {
  const cards = getCards();
  cards.push(card);
  localStorage.setItem(KEY, JSON.stringify(cards));
}