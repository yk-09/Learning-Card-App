interface GreetingBarProps {
  name: string;
  onVaultClick: () => void;
}

export default function GreetingBar({ name, onVaultClick }: GreetingBarProps) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
      <div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{greeting},</p>
        <p style={{ fontSize: 16, fontWeight: 500 }}>{name}</p>
      </div>
      <button onClick={onVaultClick}>Vault →</button>
    </div>
  );
}