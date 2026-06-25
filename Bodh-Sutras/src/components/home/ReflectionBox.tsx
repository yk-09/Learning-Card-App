import { useState } from 'react';

interface ReflectionBoxProps {
  isOpen: boolean;
  onSave: (reflection: string) => void;
}

export default function ReflectionBox({ isOpen, onSave }: ReflectionBoxProps) {
  const [text, setText] = useState('');

  if (!isOpen) return null;

  return (
    <div style={{ background: 'var(--color-background-secondary)', borderRadius: 'var(--border-radius-md)', padding: '12px 14px', border: '0.5px solid var(--color-border-tertiary)', marginBottom: '1rem' }}>
      <p style={{ fontSize: 11, color: 'var(--color-text-secondary)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
        What do you think now?
      </p>
      <textarea
        rows={3}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write how your understanding has changed..."
        style={{ width: '100%', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-md)', padding: '8px 10px', fontSize: 13, fontFamily: 'var(--font-sans)', background: 'var(--color-background-primary)', color: 'var(--color-text-primary)', resize: 'none', outline: 'none' }}
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
        <button
          onClick={() => { if (text.trim()) { onSave(text.trim()); setText(''); } }}
          style={{ background: '#534AB7', color: '#EEEDFE', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '7px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
        >
          Save reflection
        </button>
      </div>
    </div>
  );
}