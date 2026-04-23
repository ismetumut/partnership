// Login + onboarding screen
const DEMO_CREDS = [
  { label: 'Partner (LogoSoft)', email: 'ali@logosoft.com.tr', password: 'partner123', role: 'partner' },
  { label: 'Partner (NetFin)', email: 'selin@netfin.com.tr', password: 'partner123', role: 'partner' },
  { label: 'Partner (ERP Plus)', email: 'can@erpplus.com.tr', password: 'partner123', role: 'partner' },
  { label: 'Finrota Admin', email: 'admin@finrota.com', password: 'finrota123', role: 'finrota' },
  { label: 'Finrota Sales', email: 'sales@finrota.com', password: 'finrota123', role: 'finrota' },
];

const LoginScreen = ({ onLoggedIn }) => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [err, setErr] = React.useState('');
  const [mode, setMode] = React.useState('login'); // login | apply
  const prefs = usePrefs();

  const submit = (e) => {
    e.preventDefault();
    const r = actions.login(email, password);
    if (!r.ok) { setErr(t('login.error')); return; }
    toast(`Hoş geldiniz, ${r.user.name}`, 'success');
    onLoggedIn && onLoggedIn(r.user);
  };

  const quickLogin = (creds) => {
    setEmail(creds.email); setPassword(creds.password); setErr('');
    setTimeout(() => {
      const r = actions.login(creds.email, creds.password);
      if (r.ok) { toast(`Hoş geldiniz, ${r.user.name}`, 'success'); onLoggedIn && onLoggedIn(r.user); }
    }, 50);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--bg)' }}>
      {/* LEFT: Brand panel */}
      <div style={{ background: 'linear-gradient(135deg, #F26A21 0%, #D85510 50%, #B8480C 100%)', color: 'white', padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 360, height: 360, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }}/>
        <div style={{ position: 'absolute', bottom: -120, left: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }}/>

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: 'white', color: '#F26A21', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 22 }}>F</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 18 }}>Finrota</div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>Partner Hub</div>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', maxWidth: 440 }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.15, margin: 0, letterSpacing: '-0.02em' }}>
            Finans ekiplerini stratejiye odaklıyoruz.
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, marginTop: 16, opacity: 0.9 }}>
            Netekstre, Netahsilat ve PosRapor çözümlerimizle partnerlerimiz
            müşterilerine uçtan uca finansal otomasyon sunuyor.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 32 }}>
            {[
              { k: '150+', v: 'Kurumsal müşteri' },
              { k: '40+', v: 'Aktif partner' },
              { k: '₺48M', v: 'Yıllık hakediş' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>{s.k}</div>
                <div style={{ fontSize: 11.5, opacity: 0.85 }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: 'relative', fontSize: 12, opacity: 0.75 }}>
          © 2026 Finrota · Netekstre · Netahsilat · PosRapor
        </div>
      </div>

      {/* RIGHT: Login form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          {/* Top row with lang/theme */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginBottom: 40 }}>
            <button className="tb-icon-btn" onClick={() => { const n = prefs.lang === 'tr' ? 'en' : 'tr'; setPrefs({ lang: n }); applyPrefs({ ...prefs, lang: n }); }}>
              <span style={{ fontSize: 11, fontWeight: 700 }}>{prefs.lang.toUpperCase()}</span>
            </button>
            <button className="tb-icon-btn" onClick={() => { const n = prefs.theme === 'dark' ? 'light' : 'dark'; setPrefs({ theme: n }); applyPrefs({ ...prefs, theme: n }); }}>
              <Icon name={prefs.theme === 'dark' ? 'sun' : 'moon'} size={15}/>
            </button>
          </div>

          {mode === 'login' ? (
            <>
              <h2 style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: '-0.01em' }}>{t('login.title')}</h2>
              <p style={{ color: 'var(--text-3)', marginTop: 6, fontSize: 13.5 }}>{t('login.subtitle')}</p>

              <form onSubmit={submit} style={{ marginTop: 28 }}>
                <div className="form-row">
                  <label className="label">{t('login.email')}</label>
                  <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ad.soyad@firma.com" required/>
                </div>
                <div className="form-row">
                  <label className="label">{t('login.password')}</label>
                  <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required/>
                </div>
                {err && <div className="err-text" style={{ marginBottom: 10 }}>{err}</div>}
                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '11px 16px', marginTop: 4 }}>{t('login.submit')}</button>
                <div style={{ textAlign: 'center', marginTop: 14 }}>
                  <a href="#" style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{t('login.forgot')}</a>
                </div>
              </form>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '28px 0 16px' }}>
                <div style={{ flex: 1, height: 1, background: 'var(--border)' }}/>
                <span style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.08, textTransform: 'uppercase', fontWeight: 600 }}>{t('login.demo')}</span>
                <div style={{ flex: 1, height: 1, background: 'var(--border)' }}/>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {DEMO_CREDS.map((c, i) => (
                  <button key={i} type="button" className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: 12 }} onClick={() => quickLogin(c)}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.role === 'finrota' ? 'var(--brand)' : 'var(--info)' }}/>
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="text-xs text-muted" style={{ marginTop: 10, textAlign: 'center' }}>{t('login.demo.hint')}</div>

              <div className="hr" style={{ margin: '28px 0 20px' }}/>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{t('login.partner_title')}</div>
                <div className="text-xs text-muted" style={{ marginTop: 2 }}>{t('login.partner_sub')}</div>
                <button className="btn btn-ghost btn-sm" style={{ marginTop: 10 }} onClick={() => setMode('apply')}>
                  {t('login.apply')} <Icon name="arrowRight" size={13}/>
                </button>
              </div>
            </>
          ) : (
            <ApplyForm onBack={() => setMode('login')}/>
          )}
        </div>
      </div>
    </div>
  );
};

const ApplyForm = ({ onBack }) => {
  const [sent, setSent] = React.useState(false);
  if (sent) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--success-bg)', color: 'var(--success)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
          <Icon name="check" size={28}/>
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Başvurunuz alındı</h3>
        <p className="text-muted text-sm" style={{ marginTop: 6 }}>24 saat içinde sizinle iletişime geçeceğiz.</p>
        <button className="btn btn-secondary" style={{ marginTop: 20 }} onClick={onBack}>Girişe dön</button>
      </div>
    );
  }
  return (
    <>
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: 10, padding: '4px 8px' }} onClick={onBack}>
        <Icon name="chevronLeft" size={14}/> Geri
      </button>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Partner Başvurusu</h2>
      <p style={{ color: 'var(--text-3)', marginTop: 6, fontSize: 13 }}>Aşağıdaki formu doldurun, ekibimiz sizinle iletişime geçsin.</p>
      <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ marginTop: 20 }}>
        <div className="form-row"><label className="label">Firma Adı</label><input className="input" required/></div>
        <div className="form-row"><label className="label">Web Sitesi</label><input className="input" placeholder="firma.com"/></div>
        <div className="form-row-grid">
          <div className="form-row"><label className="label">İletişim Kişisi</label><input className="input" required/></div>
          <div className="form-row"><label className="label">E-posta</label><input className="input" type="email" required/></div>
        </div>
        <div className="form-row">
          <label className="label">Partner Tipi</label>
          <select className="select">
            <option>Çözüm Ortağı (ERP/entegrasyon)</option>
            <option>Satış Partneri (reseller)</option>
            <option>Her ikisi</option>
          </select>
        </div>
        <div className="form-row"><label className="label">Kısa Açıklama</label><textarea className="textarea" placeholder="Hangi sektörlerde hizmet veriyorsunuz? Mevcut müşteri portföyünüz?"/></div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '11px 16px', marginTop: 6 }}>Başvuruyu Gönder</button>
      </form>
    </>
  );
};

window.LoginScreen = LoginScreen;
