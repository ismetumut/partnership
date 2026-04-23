// Training library - shared between partner (view/take) and finrota (manage)
const TrainingPage = ({ role, currentUser }) => {
  const store = useStore();
  const [cat, setCat] = React.useState('all');
  const [selected, setSelected] = React.useState(null);
  const [showUpload, setShowUpload] = React.useState(false);

  const certs = store.certifications.filter(c => c.userId === currentUser.id);
  const getCert = (tid) => certs.find(c => c.trainingId === tid);
  const cats = [
    { id: 'all', label: 'Tümü', icon: 'book' },
    { id: 'onboarding', label: 'Başlangıç', icon: 'zap' },
    { id: 'product', label: 'Ürün', icon: 'folder' },
    { id: 'sales', label: 'Satış', icon: 'target' },
    { id: 'technical', label: 'Teknik', icon: 'settings' },
  ];

  const filtered = cat === 'all' ? store.trainings : store.trainings.filter(t => t.category === cat);
  const completed = certs.filter(c => c.status === 'completed').length;
  const totalRequired = store.trainings.filter(t => t.required).length;
  const completedRequired = certs.filter(c => c.status === 'completed' && store.trainings.find(t => t.id === c.trainingId)?.required).length;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.training')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>Ürün eğitimleri, satış playbook'ları ve sertifikasyon programları</div>
        </div>
        {role === 'finrota' && <button className="btn btn-primary" onClick={() => setShowUpload(true)}><Icon name="upload" size={15}/>İçerik Yükle</button>}
      </div>

      {/* Progress banner for partner */}
      {role === 'partner' && (
        <div className="card card-pad" style={{ background: 'linear-gradient(135deg, #F26A21 0%, #D85510 100%)', color: 'white', border: 'none', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <Icon name="award" size={28}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, opacity: 0.9 }}>Sertifikasyon İlerlemeniz</div>
            <div style={{ fontSize: 22, fontWeight: 700, margin: '2px 0' }}>{completedRequired}/{totalRequired} zorunlu eğitim tamamlandı</div>
            <div style={{ height: 6, background: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ width: `${totalRequired ? (completedRequired/totalRequired)*100 : 0}%`, height: '100%', background: 'white' }}/>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 28, fontWeight: 800 }}>{completed}</div>
            <div style={{ fontSize: 11, opacity: 0.9 }}>Eğitim tamamlandı</div>
          </div>
        </div>
      )}

      {/* Categories */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {cats.map(c => (
          <button key={c.id} className={cat === c.id ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} onClick={() => setCat(c.id)}>
            <Icon name={c.icon} size={13}/> {c.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
        {filtered.map(tr => {
          const cert = getCert(tr.id);
          return (
            <div key={tr.id} className="card" style={{ cursor: 'pointer', transition: 'transform 0.12s, box-shadow 0.12s' }} onClick={() => setSelected(tr)}
                 onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--sh-md)'; }}
                 onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              <div style={{ height: 110, background: `linear-gradient(135deg, var(--brand-50), var(--brand-100))`, borderRadius: 'var(--r-lg) var(--r-lg) 0 0', display: 'grid', placeItems: 'center', fontSize: 44, position: 'relative' }}>
                {tr.thumb}
                {tr.type === 'video' && <div style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(0,0,0,0.6)', color: 'white', padding: '3px 8px', borderRadius: 4, fontSize: 10.5, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="play" size={10}/> VIDEO</div>}
                {tr.type === 'pdf' && <div style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(0,0,0,0.6)', color: 'white', padding: '3px 8px', borderRadius: 4, fontSize: 10.5, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="pdf" size={10}/> PDF</div>}
                {tr.required && <span className="badge" style={{ position: 'absolute', top: 8, left: 8, background: 'var(--brand)', color: 'white' }}>Zorunlu</span>}
                {cert?.status === 'completed' && <div style={{ position: 'absolute', top: 8, right: 8, width: 24, height: 24, borderRadius: '50%', background: 'var(--success)', color: 'white', display: 'grid', placeItems: 'center' }}><Icon name="check" size={14}/></div>}
              </div>
              <div style={{ padding: 14 }}>
                <div style={{ fontWeight: 600, fontSize: 13.5, lineHeight: 1.3, marginBottom: 4 }}>{tr.title}</div>
                <div className="text-xs text-muted" style={{ marginBottom: 8 }}>{tr.duration} · {tr.level}</div>
                {cert?.status === 'in-progress' && (
                  <div>
                    <div className="pbar"><div className="pbar-fill" style={{ width: `${cert.progress}%` }}/></div>
                    <div className="text-xs text-muted mt-1">%{cert.progress} tamamlandı</div>
                  </div>
                )}
                {cert?.status === 'completed' && <div className="text-xs" style={{ color: 'var(--success)', fontWeight: 600 }}><Icon name="checkCircle" size={11}/> Tamamlandı · {cert.score}/100</div>}
                {!cert && <div className="text-xs text-muted">Henüz başlanmadı</div>}
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} width={640}
        footer={role === 'partner' && getCert(selected?.id)?.status !== 'completed' &&
          <><button className="btn btn-ghost" onClick={() => setSelected(null)}>Kapat</button>
          <button className="btn btn-primary" onClick={() => { actions.markTrainingComplete(currentUser.id, selected.id); toast('Eğitim tamamlandı! 🎓', 'success'); setSelected(null); }}>
            <Icon name="check" size={15}/>Tamamla
          </button></>
        }>
        {selected && (
          <div>
            <div style={{ height: 200, background: `linear-gradient(135deg, var(--brand-50), var(--brand-100))`, borderRadius: 'var(--r-md)', display: 'grid', placeItems: 'center', fontSize: 64, marginBottom: 16 }}>
              {selected.thumb}
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <span className="badge badge-silver">{selected.category}</span>
              <span className="badge badge-silver">{selected.level}</span>
              <span className="badge badge-silver">{selected.duration}</span>
              {selected.required && <span className="badge" style={{ background: 'var(--brand)', color: 'white' }}>Zorunlu</span>}
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6 }}>{selected.description}</p>
          </div>
        )}
      </Modal>

      {showUpload && <Modal open onClose={() => setShowUpload(false)} title="Yeni Eğitim İçeriği" footer={<>
        <button className="btn btn-ghost" onClick={() => setShowUpload(false)}>{t('common.cancel')}</button>
        <button className="btn btn-primary" onClick={() => { toast('Eğitim eklendi', 'success'); setShowUpload(false); }}>{t('common.save')}</button>
      </>}>
        <div className="form-row"><label className="label">Başlık</label><input className="input"/></div>
        <div className="form-row-grid">
          <div className="form-row"><label className="label">Kategori</label>
            <select className="select">{cats.filter(c => c.id !== 'all').map(c => <option key={c.id}>{c.label}</option>)}</select>
          </div>
          <div className="form-row"><label className="label">Seviye</label>
            <select className="select"><option>Başlangıç</option><option>Orta</option><option>İleri</option></select>
          </div>
        </div>
        <div className="form-row"><label className="label">Açıklama</label><textarea className="textarea"/></div>
        <div style={{ border: '2px dashed var(--border-strong)', borderRadius: 'var(--r-md)', padding: 24, textAlign: 'center' }}>
          <Icon name="upload" size={28}/><div style={{ fontWeight: 600, marginTop: 6 }}>Dosya yükleyin</div>
          <div className="text-xs text-muted">MP4, PDF, veya link (max 500 MB)</div>
        </div>
      </Modal>}
    </div>
  );
};

window.TrainingPage = TrainingPage;
