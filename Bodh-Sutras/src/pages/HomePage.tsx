import GreetingBar from '../components/home/GreetingBar';
import { useState, useEffect } from 'react';
import TodayCard from '../components/home/TodayCard';
import { getTodayCard } from '../utils/todayCard';

import type { Card } from '../types/card';

interface HomePageProps {
  onVaultClick: () => void;
  onNewCardClick: () => void;
}

export default function HomePage({ onVaultClick, onNewCardClick }: HomePageProps) {

  const [todayCard, setTodayCard] = useState<Card | null>(null);

  useEffect(() => {
    setTodayCard(getTodayCard());
  }, []);
  
  return (
    <div>
      <GreetingBar name="Yash" onVaultClick={onVaultClick} />

      {todayCard ? (
        <TodayCard
          card={todayCard}
          onAgree={handleAgree}
          onEvolved={handleEvolved}
        />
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