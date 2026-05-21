export default function Header({ activeChain, setActiveChain }) {
  return (
    <header style={{
      borderBottom: '1px solid var(--border)',
      background: 'linear-gradient(90deg, var(--bg-deep) 0%, var(--bg-surface) 100%)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 24px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, var(--sol-green), var(--bnb-yellow))',
            borderRadius: '6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '16px',
          }}>💎</div>
          <div>
            <div style={{
              fontFamily: "'Syne', sans-serif", fontWeight: '800',
              fontSize: '15px', color: 'var(--text-primary)',
              letterSpacing: '-0.5px', lineHeight: 1,
            }}>GEM HUNTER</div>
            <div style={{ fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '2px', marginTop: '2px' }}>
              ALPHA RESEARCH FRAMEWORK
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex', background: 'var(--bg-raised)',
          border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden',
        }}>
          {[
            { id: 'solana', label: '◎ SOLANA', color: 'var(--sol-green)' },
            { id: 'bnb', label: '⬡ BNB CHAIN', color: 'var(--bnb-yellow)' },
          ].map(chain => (
            <button key={chain.id} onClick={() => setActiveChain(chain.id)} style={{
              padding: '8px 18px',
              background: activeChain === chain.id ? chain.color : 'transparent',
              color: activeChain === chain.id ? '#080C14' : 'var(--text-muted)',
              border: 'none', fontSize: '11px', fontWeight: '700',
              letterSpacing: '1px', transition: 'all 0.15s', whiteSpace: 'nowrap',
            }}>
              {chain.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '1px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--sol-green)', animation: 'pulse-dot 2s ease infinite' }} />
          LIVE
        </div>
      </div>
    </header>
  );
}
