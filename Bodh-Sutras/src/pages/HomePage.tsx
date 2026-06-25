import GreetingBar from '../components/home/GreetingBar';

interface HomePageProps {
  onVaultClick: () => void;
  onNewCardClick: () => void;
}

export default function HomePage({ onVaultClick, onNewCardClick }: HomePageProps) {
  return (
    <div>
      <GreetingBar name="Yash" onVaultClick={onVaultClick} />

      <button onClick={onNewCardClick}>
        + New card
      </button>
    </div>
  );
}