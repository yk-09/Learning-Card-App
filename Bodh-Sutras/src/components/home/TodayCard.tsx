import { Themes } from '../../constants/theme';
import type { Card } from '../../types/card';

interface TodayCardProps {
  card: Card;
  onAgree: () => void;
  onEvolved: () => void;
}

export default function TodayCard({ card, onAgree, onEvolved }: TodayCardProps) {
  const theme = Themes[card.theme];
  const daysAgo = Math.floor(
    (new Date().getTime() - new Date(card.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div style={{ background: theme.bg, border: `0.5px solid ${theme.border}`, borderRadius: 'var(--border-radius-lg)', padding: '1.4rem', position: 'relative', overflow: 'hidden', marginBottom: '1rem' }}>
      <div style={{ position: 'absolute', right: -10, bottom: -10, fontSize: 80, opacity: 0.08, pointerEvents: 'none' }}>
        {theme.motif}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 500, background: theme.tag.bg, color: theme.tag.color, padding: '3px 9px', borderRadius: 12 }}>
          {card.theme}
        </span>
        <span style={{ fontSize: 11, color: theme.tag.color, opacity: 0.6 }}>
          {daysAgo} days ago
        </span>
      </div>

      <p style={{ fontSize: 16, fontWeight: 500, color: theme.tag.color, marginBottom: 14, lineHeight: 1.4 }}>
        {card.topic}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 14 }}>
        {card.learnings.map(l => (
          <div key={l.id} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: theme.dot, flexShrink: 0, marginTop: 6 }} />
            <span style={{ fontSize: 13, color: theme.tag.color, opacity: 0.85, lineHeight: 1.5 }}>{l.sutra}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={onAgree} style={{ flex: 1, background: 'rgba(255,255,255,0.35)', border: '0.5px solid rgba(0,0,0,0.12)', borderRadius: 'var(--border-radius-md)', padding: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', color: theme.tag.color }}>
          ✓ Still agree
        </button>
        <button onClick={onEvolved} style={{ flex: 1, background: 'rgba(0,0,0,0.08)', border: '0.5px solid rgba(0,0,0,0.12)', borderRadius: 'var(--border-radius-md)', padding: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', color: theme.tag.color }}>
          ↗ My thinking evolved
        </button>
      </div>
    </div>
  );
}