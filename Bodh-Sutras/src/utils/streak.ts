export function getStreak(): number {
  try {
    return parseInt(localStorage.getItem('streak') || '0');
  } catch {
    return 0;
  }
}

export function markTodayDone(): void {
  const last = localStorage.getItem('streak_last_date');
  const today = new Date().toDateString();
  if (last === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const streak = last === yesterday.toDateString()
    ? getStreak() + 1
    : 1;

  localStorage.setItem('streak', String(streak));
  localStorage.setItem('streak_last_date', today);
}