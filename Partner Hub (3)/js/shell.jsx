// App shell: Sidebar + Topbar
// Usage: <AppShell role="partner"|"finrota" currentUser={u} page={p} onNav={fn}>{children}</AppShell>

const NAV_PARTNER = [
  { key: 'dashboard', icon: 'dashboard', label: 'nav.dashboard' },
  { key: 'opportunities', icon: 'target', label: 'nav.opportunities' },
  { key: 'new_opp', icon: 'plus', label: 'nav.new_opp' },
  { key: 'customers', icon: 'building', label: 'nav.customers' },
  { key: 'commissions', icon: 'dollar', label: 'nav.commissions' },
  { key: 'training', icon: 'book', label: 'nav.training' },
  { key: 'marketing', icon: 'folder', label: 'nav.marketing' },
  { key: 'messages', icon: 'chat', label: 'nav.messages' },
  { key: 'support', icon: 'help', label: 'nav.support' },
  { key: 'announcements', icon: 'megaphone', label: 'nav.announcements' },
];

const NAV_FINROTA = [
  { key: 'dashboard', icon: 'dashboard', label: 'nav.dashboard' },
  { key: 'partners', icon: 'users', label: 'nav.partners' },
  { key: 'opportunities', icon: 'target', label: 'nav.opportunities' },
  { key: 'customers', icon: 'building', label: 'nav.customers' },
  { key: 'commissions', icon: 'dollar', label: 'nav.commissions' },
  { key: 'approvals', icon: 'checkCircle', label: 'nav.approvals' },
  { key: 'messages', icon: 'chat', label: 'nav.messages' },
  { key: 'support', icon: 'help', label: 'nav.support' },
  { key: 'training', icon: 'book', label: 'nav.training' },
  { key: 'announcements', icon: 'megaphone', label: 'nav.announcements' },
  { key: 'reports', icon: 'chart', label: 'nav.reports' },
];

const Sidebar = ({ role, currentUser, page, onNav, badges = {} }) => {
  const nav = role === 'finrota' ? NAV_FINROTA : NAV_PARTNER;
  return (
    <aside className="app-sidebar">
      <div className="sb-brand">
        <div className="sb-brand-mark">F</div>
        <div className="sb-brand-text">
          <div className="sb-brand-name">{t('brand.name')}</div>
          <div className="sb-brand-tag">{t('brand.tagline')}{role === 'finrota' ? ' · Admin' : ''}</div>
        </div>
      </div>

      <nav className="sb-nav">
        <div className="sb-section-label">{role === 'finrota' ? 'FINROTA' : 'PARTNER'}</div>
        {nav.map(item => (
          <button key={item.key} className={`sb-item ${page === item.key ? 'active' : ''}`} onClick={() => onNav(item.key)}>
            <span className="sb-item-icon"><Icon name={item.icon} size={17}/></span>
            <span>{t(item.label)}</span>
            {badges[item.key] != null && badges[item.key] > 0 && (
              <span className={`sb-item-badge ${item.key === page ? '' : 'muted'}`}>{badges[item.key]}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sb-footer">
        <button className={`sb-item ${page === 'settings' ? 'active' : ''}`} onClick={() => onNav('settings')}>
          <span className="sb-item-icon"><Icon name="settings" size={17}/></span>
          <span>{t('nav.settings')}</span>
        </button>
        <div style={{ height: 4 }}/>
        <div className="sb-user" onClick={() => onNav('settings')}>
          <div className="sb-user-avatar">{currentUser?.avatar || '?'}</div>
          <div className="sb-user-info">
            <div className="sb-user-name">{currentUser?.name}</div>
            <div className="sb-user-role">{currentUser?.title}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Topbar = ({ title, right, onSwitchRole, currentRole }) => {
  const prefs = usePrefs();
  const [showSwitch, setShowSwitch] = React.useState(false);

  return (
    <header className="app-topbar">
      <div className="tb-title">{title}</div>
      <div className="tb-spacer"/>

      <div className="tb-search">
        <span className="tb-search-icon"><Icon name="search" size={15}/></span>
        <input placeholder={t('common.search')}/>
      </div>

      {/* Role switcher (demo mode) */}
      {onSwitchRole && (
        <div style={{ position: 'relative' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowSwitch(!showSwitch)}>
            <Icon name="users" size={14}/>
            {currentRole === 'finrota' ? 'Finrota' : 'Partner'}
            <Icon name="chevronDown" size={12}/>
          </button>
          {showSwitch && (
            <div className="menu" style={{ top: 42, right: 0 }} onMouseLeave={() => setShowSwitch(false)}>
              <div className="text-xs text-muted" style={{ padding: '6px 10px' }}>Demo: Hızlı rol değiştir</div>
              <div className="menu-sep"/>
              {getState().users.map(u => (
                <div key={u.id} className="menu-item" onClick={() => { actions.loginAs(u.id); setShowSwitch(false); }}>
                  <Avatar name={u.name} size="sm"/>
                  <div style={{ lineHeight: 1.2 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{u.name}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{u.role === 'finrota' ? 'Finrota' : 'Partner'} · {u.title}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Lang toggle */}
      <button className="tb-icon-btn" onClick={() => setPrefs({ lang: prefs.lang === 'tr' ? 'en' : 'tr' }) || applyPrefs({ ...prefs, lang: prefs.lang === 'tr' ? 'en' : 'tr' })} title="Language">
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.4 }}>{prefs.lang.toUpperCase()}</span>
      </button>

      {/* Theme toggle */}
      <button className="tb-icon-btn" onClick={() => { const next = prefs.theme === 'dark' ? 'light' : 'dark'; setPrefs({ theme: next }); applyPrefs({ ...prefs, theme: next }); }} title="Theme">
        <Icon name={prefs.theme === 'dark' ? 'sun' : 'moon'} size={16}/>
      </button>

      {/* Notifications */}
      <button className="tb-icon-btn" title="Notifications">
        <Icon name="bell" size={17}/>
        <span className="tb-icon-btn-dot"/>
      </button>

      {right}
    </header>
  );
};

const AppShell = ({ role, currentUser, page, onNav, title, badges, children, onSwitchRole }) => {
  return (
    <div className="app-shell">
      <Sidebar role={role} currentUser={currentUser} page={page} onNav={onNav} badges={badges}/>
      <Topbar title={title} onSwitchRole={onSwitchRole} currentRole={role}/>
      <main className="app-main">{children}</main>
    </div>
  );
};

Object.assign(window, { AppShell, Sidebar, Topbar, NAV_PARTNER, NAV_FINROTA });
