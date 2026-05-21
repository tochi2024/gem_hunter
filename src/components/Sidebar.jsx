export default function Sidebar({ phases, activePhase, setActivePhase }) {
  const navItems = [
    ...phases.map(p => ({ id: p.id, label: p.label, title: p.title, color: p.color, icon: p.icon })),
    { id: 'flags', label: 'Checklist', title: 'Red / Green Flags', color: '#EF4444', icon: 'FLAG' },
    { id: 'checklist', label: 'Pre-Entry', title: 'Trade Checklist', color: '#00FFA3', icon: 'CHEK' },
  ];

  return (
    <aside style={{
      width: '200px', flexShrink: 0,
      borderRight: '1px solid var(--border)',
      background: 'var(--bg-deep)',
      overflowY: 'auto',
      padding: '12px 0',
    }}>
      {navItems.map((item, i) => {
        const isActive = activePhase === item.id;
        const isDivider = i === phases.length;
        return (
          <div key={item.id}>
            {isDivider && <div style={{ height: '1px', background: 'var(--border)', margin: '8px 12px' }} />}
            <button onClick={() => setActivePhase(item.id)} style={{
              width: '100%', padding: '12px 16px',
              background: isActive ? 'var(--bg-surface)' : 'transparent',
              borderLeft: `3px solid ${isActive ? item.color : 'transparent'}`,
              border: 'none', textAlign: 'left', transition: 'all 0.15s',
            }}>
              <div style={{ fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '2px', marginBottom: '3px' }}>
                {item.label}
              </div>
              <div style={{ fontSize: '11px', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: '600' }}>
                {item.title}
              </div>
            </button>
          </div>
        );
      })}
    </aside>
  );
}
