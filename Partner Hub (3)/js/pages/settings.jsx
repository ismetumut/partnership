// Settings page (shared)
const SettingsPage = ({ currentUser }) => {
  const prefs = usePrefs();
  const [tab, setTab] = React.useState('profile');

  return (
    <div style={{ maxWidth: 780, margin: '0 auto' }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 16px' }}>{t('nav.settings')}</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24 }}>
        <div>
          {[
            { k: 'profile', l: t('settings.profile'), i: 'user' },
            { k: 'security', l: t('settings.security'), i: 'lock' },
            { k: 'prefs', l: 'Tercihler', i: 'settings' },
            { k: 'data', l: 'Veri', i: 'file' },
          ].map(x => (
            <div key={x.k} onClick={() => setTab(x.k)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 'var(--r-md)', cursor: 'pointer', background: tab === x.k ? 'var(--brand-50)' : 'transparent', color: tab === x.k ? 'var(--brand-700)' : 'var(--text-2)', fontWeight: 500, fontSize: 13, marginBottom: 2 }}>
              <Icon name={x.i} size={15}/> {x.l}
            </div>
          ))}
          <div className="hr"/>
          <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--danger)' }} onClick={() => { actions.logout(); toast('Çıkış yapıldı', 'success'); }}>
            <Icon name="logout" size={15}/> {t('settings.logout')}
          </button>
        </div>

        <div className="card card-pad" style={{ padding: 28 }}>
          {tab === 'profile' && (
            <>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
                <div className="avatar avatar-lg" style={{ width: 64, height: 64, fontSize: 22 }}>{currentUser.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>{currentUser.name}</div>
                  <div className="text-muted text-sm">{currentUser.title}</div>
                  <div className="text-xs text-muted mt-1">{currentUser.email}</div>
                </div>
              </div>
              <div className="form-row-grid">
                <div className="form-row"><label className="label">Ad Soyad</label><input className="input" defaultValue={currentUser.name}/></div>
                <div className="form-row"><label className="label">Ünvan</label><input className="input" defaultValue={currentUser.title}/></div>
              </div>
              <div className="form-row"><label className="label">E-posta</label><input className="input" defaultValue={currentUser.email}/></div>
              <button className="btn btn-primary" onClick={() => toast('Profil güncellendi', 'success')}>Kaydet</button>
            </>
          )}
          {tab === 'security' && (
            <>
              <div className="form-row"><label className="label">Mevcut şifre</label><input className="input" type="password"/></div>
              <div className="form-row"><label className="label">Yeni şifre</label><input className="input" type="password"/></div>
              <div className="form-row"><label className="label">Yeni şifre (tekrar)</label><input className="input" type="password"/></div>
              <button className="btn btn-primary" onClick={() => toast('Şifre güncellendi', 'success')}>Şifreyi Değiştir</button>
              <div className="hr"/>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div><div style={{ fontWeight: 600, fontSize: 13.5 }}>İki Faktörlü Kimlik Doğrulama</div><div className="text-xs text-muted">Ek güvenlik için SMS/Authenticator</div></div>
                <div className="switch" onClick={(e) => e.currentTarget.classList.toggle('on')}/>
              </div>
            </>
          )}
          {tab === 'prefs' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div><div style={{ fontWeight: 600, fontSize: 13.5 }}>{t('settings.theme')}</div><div className="text-xs text-muted">Açık veya koyu tema</div></div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className={prefs.theme === 'light' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} onClick={() => { setPrefs({ theme: 'light' }); applyPrefs({ ...prefs, theme: 'light' }); }}><Icon name="sun" size={13}/>Açık</button>
                  <button className={prefs.theme === 'dark' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} onClick={() => { setPrefs({ theme: 'dark' }); applyPrefs({ ...prefs, theme: 'dark' }); }}><Icon name="moon" size={13}/>Koyu</button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div><div style={{ fontWeight: 600, fontSize: 13.5 }}>{t('settings.language')}</div><div className="text-xs text-muted">Arayüz dili</div></div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className={prefs.lang === 'tr' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} onClick={() => { setPrefs({ lang: 'tr' }); applyPrefs({ ...prefs, lang: 'tr' }); }}>Türkçe</button>
                  <button className={prefs.lang === 'en' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} onClick={() => { setPrefs({ lang: 'en' }); applyPrefs({ ...prefs, lang: 'en' }); }}>English</button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                <div><div style={{ fontWeight: 600, fontSize: 13.5 }}>E-posta Bildirimleri</div><div className="text-xs text-muted">Fırsat güncellemeleri, mesajlar</div></div>
                <div className="switch on"/>
              </div>
            </>
          )}
          {tab === 'data' && (
            <>
              <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 4 }}>Prototip Verisi</div>
              <div className="text-xs text-muted mb-4">Bu prototip verileri tarayıcınızın localStorage'ında tutar. Tüm veriyi sıfırlamak için aşağıdaki butonu kullanın.</div>
              <button className="btn btn-danger" onClick={() => { if (confirm('Tüm veri silinecek. Emin misiniz?')) { actions.resetAll(); toast('Veriler sıfırlandı', 'success'); } }}>
                <Icon name="trash" size={15}/>Tüm Veriyi Sıfırla
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

window.SettingsPage = SettingsPage;
