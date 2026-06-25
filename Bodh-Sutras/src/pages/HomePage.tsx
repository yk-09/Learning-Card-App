import GreetingBar from '../components/home/GreetingBar';
import { useState, useEffect } from 'react';
import TodayCard from '../components/home/TodayCard';
import ReflectionBox from '../components/home/ReflectionBox';
import { getTodayCard } from '../utils/todayCard';
import StreakBar from '../components/home/StreakBar';
import { getStreak, markTodayDone } from '../utils/streak';
import type { Card } from '../types/card';

interface HomePageProps {
  onVaultClick: () => void;
  onNewCardClick: () => void;
}

export default function HomePage({ onVaultClick, onNewCardClick }: HomePageProps) {

  const [todayCard, setTodayCard] = useState<Card | null>(null);
  const [streak, setStreak] = useState(0);
  const [showReflection, setShowReflection] = useState(false);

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
  
  return (
    <div>
      <GreetingBar name="Yash" onVaultClick={onVaultClick} />
      <StreakBar streak={streak} />

      {todayCard ? (
        <>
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
        <div>
          No cards yet. Create your first one below.
        </div>
      )}

      <button onClick={onNewCardClick}>
        + New card
      </button>
    </div>
  );
}