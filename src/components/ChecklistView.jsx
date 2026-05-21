import { useState } from 'react';

export default function ChecklistView({ checklist }) {
  const [checked, setChecked] = useState({});

  const toggle = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  const reset = () => setChecked({});

  const count = Object.values(checked).filter(Boolean).length;
  const total = checklist.length;
  const pct = Math.round((count / total) * 100);
  const readyColor = pct === 100 ? '#00FFA3' : pct >= 75 ? '#F0B90B' : '#EF4444';

  return (
    <div className="fade-in" style={{ maxWidth: '680px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: '800',
          fontSize: '28px', color: 'var(--text-primary)',
          letterSpacing: '-0.5px', marginBottom: '8px',
        }}>Pre-Entry Trade Checklist</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Complete every item before executing a gem entry
        </p>
      </div>

      {/* Progress */}
      <div style={{
        background: 'var(--bg-surface)', border: '1px solid var(--border)',
        borderRadius: '10px', padding: '20px', marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '1px' }}>COMPLETION</span>
          <span style={{ fontSize: '22px', fontWeight: '700', color: readyColor, fontFamily: "'Syne', sans-serif" }}>
            {count}/{total}
          </span>
        </div>
        <div style={{ height: '4px', background: 'var(--bg-raised)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: pct + '%',
            background: readyColor,
            borderRadius: '2px', transition: 'width 0.3s ease',
          }} />
        </div>
        <div style={{ marginTop: '10px', fontSize: '11px', color: readyColor }}>
          {pct === 100 ? '✓ ALL CHECKS PASSED — ENTRY AUTHORIZED' : pct >= 75 ? '⚠ ALMOST READY — COMPLETE REMAINING ITEMS' : '✗ NOT READY — COMPLETE MORE CHECKS'}
        </div>
      </div>

      {/* Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
        {checklist.map((item, i) => {
          const isChecked = !!checked[item.id];
          return (
            <button
              key={item.id}
              onClick={() => toggle(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                background: isChecked ? '#00FFA308' : 'var(--bg-surface)',
                border: `1px solid ${isChecked ? '#00FFA330' : 'var(--border)'}`,
                borderRadius: '8px', padding: '14px 16px',
                textAlign: 'left', transition: 'all 0.15s',
              }}
            >
              <div style={{
                width: '20px', height: '20px', flexShrink: 0,
                border: `2px solid ${isChecked ? 'var(--sol-green)' : 'var(--border-hover)'}`,
                borderRadius: '4px',
                background: isChecked ? 'var(--sol-green)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}>
                {isChecked && <span style={{ color: '#080C14', fontSize: '11px', fontWeight: '700' }}>✓</span>}
              </div>
              <div style={{ flex: 1 }}>
                <span style={{
                  fontSize: '10px', color: 'var(--text-muted)',
                  marginRight: '10px', letterSpacing: '1px',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ fontSize: '12px', color: isChecked ? 'var(--text-secondary)' : 'var(--text-primary)' }}>
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <button
        onClick={reset}
        style={{
          background: 'transparent', border: '1px solid var(--border)',
          color: 'var(--text-muted)', borderRadius: '6px',
          padding: '10px 20px', fontSize: '11px', letterSpacing: '1px',
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => { e.target.style.borderColor = 'var(--border-hover)'; e.target.style.color = 'var(--text-secondary)'; }}
        onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-muted)'; }}
      >
        RESET CHECKLIST
      </button>
    </div>
  );
}
