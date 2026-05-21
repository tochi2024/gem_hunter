export default function FlagsView({ redFlags, greenFlags }) {
  return (
    <div className="fade-in" style={{ maxWidth: '900px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: '800',
          fontSize: '28px', color: 'var(--text-primary)',
          letterSpacing: '-0.5px', marginBottom: '8px',
        }}>Red & Green Flag Checklist</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Run every token through this before committing capital
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Red Flags */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444' }} />
            <span style={{ fontSize: '10px', color: '#EF4444', letterSpacing: '2px' }}>RED FLAGS — AVOID</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {redFlags.map((flag, i) => (
              <div key={i} style={{
                background: 'var(--bg-surface)',
                border: '1px solid #EF444420',
                borderLeft: '3px solid #EF4444',
                borderRadius: '6px', padding: '11px 14px',
                fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.5',
              }}>
                <span style={{ color: '#EF4444', marginRight: '8px' }}>✗</span>{flag}
              </div>
            ))}
          </div>
        </div>

        {/* Green Flags */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--sol-green)' }} />
            <span style={{ fontSize: '10px', color: 'var(--sol-green)', letterSpacing: '2px' }}>GREEN FLAGS — CONVICTION</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {greenFlags.map((flag, i) => (
              <div key={i} style={{
                background: 'var(--bg-surface)',
                border: '1px solid #00FFA320',
                borderLeft: '3px solid var(--sol-green)',
                borderRadius: '6px', padding: '11px 14px',
                fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.5',
              }}>
                <span style={{ color: 'var(--sol-green)', marginRight: '8px' }}>✓</span>{flag}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        marginTop: '24px', background: 'var(--bg-surface)',
        border: '1px solid var(--border)', borderRadius: '10px', padding: '20px',
      }}>
        <div style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '2px', marginBottom: '10px' }}>RULE OF THUMB</div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.9' }}>
          Require <span style={{ color: 'var(--sol-green)', fontWeight: '700' }}>6+ green flags</span> and{' '}
          <span style={{ color: '#EF4444', fontWeight: '700' }}>zero red flags</span> before entering.
          One red flag alone — especially honeypot, unrevoked mint, or {'>'} 50% concentration — is an automatic pass regardless of other signals.
          Position size: <span style={{ color: 'var(--accent-orange)' }}>never more than 2–3% of total portfolio</span> on any single early gem.
        </p>
      </div>
    </div>
  );
}
