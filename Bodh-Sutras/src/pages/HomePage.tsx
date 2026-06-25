import { useState, useEffect } from 'react';
import GreetingBar from '../components/home/GreetingBar';
import StreakBar from '../components/home/StreakBar';
import TodayCard from '../components/home/TodayCard';
import ReflectionBox from '../components/home/ReflectionBox';
import { getTodayCard } from '../utils/todayCard';
import { updateCard } from '../utils/storage';
import { getStreak, markTodayDone } from '../utils/streak';
import type { Card } from '../types/card';

interface HomePageProps {
  onVaultClick: () => void;
  onNewCardClick: () => void;
}

export default function HomePage({ onVaultClick, onNewCardClick }: HomePageProps) {
  const [todayCard, setTodayCard] = useState<Card | null>(null);
  const [showReflection, setShowReflection] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setTodayCard(getTodayCard());
    setStreak(getStreak());
  }, []);

  function handleAgree() {
    markTodayDone();
    setStreak(getStreak());
    setShowReflection(false);
  }

  function handleEvolved() {
    setShowReflection(true);
  }

  function handleSaveReflection(reflection: string) {
    if (!todayCard) return;
    const updated = { ...todayCard, updatedReflection: reflection };
    updateCard(updated);
    setTodayCard(updated);
    markTodayDone();
    setStreak(getStreak());
    setShowReflection(false);
  }

  return (
    <div style={{ maxWidth: 420, margin: '0 auto', padding: '1.5rem', fontFamily: 'var(--font-sans)' }}>
      <GreetingBar name="Yash" onVaultClick={onVaultClick} />
      <StreakBar streak={streak} />

      {todayCard ? (
        <>
          <p style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            Today's card
          </p>
          <TodayCard
            card={todayCard}
            onAgree={handleAgree}
            onEvolved={handleEvolved}
          />
          <ReflectionBox
            isOpen={showReflection}
            onSave={handleSaveReflection}
          />
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--color-text-secondary)', fontSize: 14 }}>
          No cards yet. Create your first one below.
        </div>
      )}

      <button
        onClick={onNewCardClick}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: '0.5px dashed var(--color-border-secondary)', borderRadius: 'var(--border-radius-md)', padding: '10px 16px', fontSize: 13, color: 'var(--color-text-secondary)', cursor: 'pointer', background: 'none', width: '100%', marginTop: '1rem' }}
      >
        + New card
      </button>
    </div>
  );
}