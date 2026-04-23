// Marketing assets (shared)
const MarketingPage = ({ role }) => {
  const store = useStore();
  const [cat, setCat] = React.useState('all');
  const [showUpload, setShowUpload] = React.useState(false);

  const cats = [
    { id: 'all', label: 'Tümü' },
    { id: 'presentation', label: 'Sunumlar' },
    { id: 'datasheet', label: 'Datasheet' },
    { id: 'case-study', label: 'Case Study' },
    { id: 'brand', label: 'Marka' },
    { id: 'sales-tool', label: 'Satış Aracı' },
    { id: 'video', label: 'Video' },
  ];

  const filtered = cat === 'all' ? store.marketingAssets : store.marketingAssets.filter(a => a.category === cat);
  const typeColor = { pptx: '#D97706', pdf: '#DC2626', zip: '#7C3AED', xlsx: '#059669', mp4: '#0891B2' };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.marketing')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>Müşteri sunumları, one-pager'lar, marka varlıkları ve satış araçları</div>
        </div>
        {role === 'finrota' && <button className="btn btn-primary" onClick={() => setShowUpload(true)}><Icon name="upload" size={15}/>Yeni Asset</button>}
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {cats.map(c => (
          <button key={c.id} className={cat === c.id ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} onClick={() => setCat(c.id)}>{c.label}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
        {filtered.map(a => (
          <div key={a.id} className="card" style={{ padding: 16, cursor: 'pointer', transition: 'transform 0.12s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.currentTarget.style.transform = ''}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 48, height: 48, borderRadius: 8, background: (typeColor[a.type] || '#64748B') + '18', color: typeColor[a.type] || '#64748B', display: 'grid', placeItems: 'center', fontSize: 22, flexShrink: 0 }}>
                {a.thumb}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.3 }}>{a.name}</div>
                <div className="text-xs text-muted" style={{ marginTop: 4 }}>
                  <span style={{ textTransform: 'uppercase', fontWeight: 600, color: typeColor[a.type] }}>{a.type}</span>
                  {' · '}{a.size}
                </div>
                <div className="text-xs text-muted" style={{ marginTop: 2 }}>Güncellenme: {fmt.date(a.updatedAt)}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}><Icon name="eye" size={13}/>Görüntüle</button>
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => toast(`${a.name} indirildi`, 'success')}><Icon name="download" size={13}/>İndir</button>
            </div>
          </div>
        ))}
      </div>

      {showUpload && <Modal open onClose={() => setShowUpload(false)} title="Yeni Asset Yükle" footer={<>
        <button className="btn btn-ghost" onClick={() => setShowUpload(false)}>{t('common.cancel')}</button>
        <button className="btn btn-primary" onClick={() => { toast('Asset yüklendi', 'success'); setShowUpload(false); }}>Yükle</button>
      </>}>
        <div className="form-row"><label className="label">Asset adı</label><input className="input"/></div>
        <div className="form-row"><label className="label">Kategori</label>
          <select className="select">{cats.filter(c => c.id !== 'all').map(c => <option key={c.id}>{c.label}</option>)}</select>
        </div>
        <div style={{ border: '2px dashed var(--border-strong)', borderRadius: 'var(--r-md)', padding: 24, textAlign: 'center' }}>
          <Icon name="upload" size={28}/><div style={{ fontWeight: 600, marginTop: 6 }}>Dosya yükleyin</div>
          <div className="text-xs text-muted">PDF, PPTX, ZIP, MP4 (max 100 MB)</div>
        </div>
      </Modal>}
    </div>
  );
};

window.MarketingPage = MarketingPage;
