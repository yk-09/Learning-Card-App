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

export function updateCard(updated: Card): void {
  const cards = getCards().map(c =>
    c.id === updated.id ? updated : c
  );
  localStorage.setItem(KEY, JSON.stringify(cards));
}

export function deleteCard(id: string): void {
  const cards = getCards().filter(c => c.id !== id);
  localStorage.setItem(KEY, JSON.stringify(cards));
}