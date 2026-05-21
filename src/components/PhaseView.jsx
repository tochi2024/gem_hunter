import { useState } from 'react';

function ToolCard({ tool, color, index }) {
  const [hovered, setHovered] = useState(false);
  const badgeColor = tool.badge === 'FREE' ? '#00FFA3' : tool.badge === 'PAID' ? '#EF4444' : '#F0B90B';

  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', gap: '16px', alignItems: 'flex-start',
        background: hovered ? 'var(--bg-raised)' : 'var(--bg-surface)',
        border: `1px solid ${hovered ? color + '50' : 'var(--border)'}`,
        borderRadius: '10px', padding: '16px 18px',
        textDecoration: 'none', transition: 'all 0.15s',
        cursor: 'pointer',
      }}
    >
      <div style={{
        width: '30px', height: '30px', flexShrink: 0,
        background: color + '18',
        border: `1px solid ${color}35`,
        borderRadius: '6px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '13px', fontWeight: '700', color: color,
      }}>{index + 1}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)' }}>{tool.name}</span>
          <span style={{
            fontSize: '9px', fontWeight: '700', letterSpacing: '1.5px',
            color: badgeColor, background: badgeColor + '18',
            border: `1px solid ${badgeColor}35`,
            padding: '2px 7px', borderRadius: '3px',
          }}>{tool.badge}</span>
          {tool.url && (
            <span style={{ fontSize: '10px', color: color, opacity: 0.7, marginLeft: 'auto' }}>↗</span>
          )}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <span style={{ color: 'var(--text-muted)' }}>›</span> {tool.action}
        </div>
      </div>
    </a>
  );
}

export default function PhaseView({ phase, activeChain }) {
  const chainData = phase.chains[activeChain];

  return (
    <div className="fade-in" style={{ maxWidth: '800px' }}>
      {/* Phase Header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: phase.color + '12',
          border: `1px solid ${phase.color}30`,
          borderRadius: '6px', padding: '5px 14px', marginBottom: '14px',
        }}>
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: phase.color }} />
          <span style={{ fontSize: '10px', color: phase.color, letterSpacing: '2.5px' }}>
            {phase.label.toUpperCase()}
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: '800',
          fontSize: '28px', color: 'var(--text-primary)',
          letterSpacing: '-0.5px', lineHeight: 1.1, marginBottom: '8px',
        }}>
          {phase.title}
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{phase.subtitle}</p>
      </div>

      {/* Chain Label */}
      <div style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '2px', marginBottom: '14px' }}>
        {activeChain === 'solana' ? '◎ SOLANA TOOLS' : '⬡ BNB CHAIN TOOLS'}
      </div>

      {/* Tools */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
        {chainData.tools.map((tool, i) => (
          <ToolCard key={i} tool={tool} color={phase.color} index={i} />
        ))}
      </div>

      {/* Pro Tip */}
      <div style={{
        background: phase.color + '08',
        border: `1px solid ${phase.color}25`,
        borderLeft: `3px solid ${phase.color}`,
        borderRadius: '8px', padding: '16px 20px',
      }}>
        <div style={{ fontSize: '9px', color: phase.color, letterSpacing: '2px', marginBottom: '8px' }}>
          ⚡ PRO TIP
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          {chainData.tip}
        </p>
      </div>
    </div>
  );
}
