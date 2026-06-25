interface StreakBarProps {
  streak: number;
}

export default function StreakBar({ streak }: StreakBarProps) {
  const days = Math.min(streak, 7);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--color-background-secondary)', borderRadius: 'var(--border-radius-md)', padding: '10px 14px', marginBottom: '1.5rem', border: '0.5px solid var(--color-border-tertiary)' }}>
      <div>
        <p style={{ fontSize: 20, fontWeight: 500 }}>{streak} 🔥</p>
        <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>day streak — keep going</p>
      </div>
      <div style={{ display: 'flex', gap: 5, marginLeft: 'auto' }}>
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: i < days ? '#C9960A' : 'var(--color-border-tertiary)' }} />
        ))}
      </div>
    </div>
  );
}