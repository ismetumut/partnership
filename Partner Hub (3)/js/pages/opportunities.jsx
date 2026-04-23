// Opportunities: kanban & list view + new/edit drawer
const OpportunitiesPage = ({ role, currentUser, initialView }) => {
  const store = useStore();
  const partnerId = currentUser?.partnerId;
  const list = role === 'partner'
    ? store.opportunities.filter(o => o.partnerId === partnerId)
    : store.opportunities;

  const [view, setView] = React.useState('kanban');
  const [editing, setEditing] = React.useState(null);
  const [filterStage, setFilterStage] = React.useState('all');
  const [filterPartner, setFilterPartner] = React.useState('all');
  const [q, setQ] = React.useState('');
  const [showNew, setShowNew] = React.useState(initialView === 'new');

  const stages = ['lead','qualified','demo','proposal','negotiation','won','lost'];
  const openStages = ['lead','qualified','demo','proposal','negotiation'];

  const filtered = list.filter(o => {
    if (filterStage !== 'all' && o.stage !== filterStage) return false;
    if (filterPartner !== 'all' && o.partnerId !== filterPartner) return false;
    if (q && !o.companyName.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const onDragStart = (e, id) => { e.dataTransfer.setData('id', id); e.currentTarget.style.opacity = '0.5'; };
  const onDragEnd = (e) => { e.currentTarget.style.opacity = '1'; };
  const onDrop = (e, stage) => {
    const id = e.dataTransfer.getData('id');
    const opp = store.opportunities.find(o => o.id === id);
    if (opp && opp.stage !== stage) {
      actions.updateOpportunity(id, { stage, activities: [...(opp.activities||[]), { type: 'stage', at: new Date().toISOString().slice(0,10), userId: currentUser.id, note: `${t('stage.' + opp.stage)} → ${t('stage.' + stage)}` }] });
      toast(`${opp.companyName} → ${t('stage.' + stage)}`, 'success');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.opportunities')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>{list.length} fırsat · Açık pipeline: <strong>{fmt.money(list.filter(o => openStages.includes(o.stage)).reduce((s,o) => s + (o.estimatedValue||0), 0))}</strong></div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div className="seg">
            <button className={view === 'kanban' ? 'active' : ''} onClick={() => setView('kanban')}><Icon name="columns" size={13}/>Kanban</button>
            <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}><Icon name="list" size={13}/>Liste</button>
          </div>
          <button className="btn btn-primary" onClick={() => setShowNew(true)}><Icon name="plus" size={15}/>{t('opp.new')}</button>
        </div>
      </div>

      <div className="card" style={{ padding: '10px 14px', marginBottom: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
          <Icon name="search" size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }}/>
          <input className="input" style={{ paddingLeft: 32 }} placeholder={t('common.search') + '…'} value={q} onChange={e => setQ(e.target.value)}/>
        </div>
        <select className="select" style={{ width: 140 }} value={filterStage} onChange={e => setFilterStage(e.target.value)}>
          <option value="all">Tüm Aşamalar</option>
          {stages.map(s => <option key={s} value={s}>{t('stage.' + s)}</option>)}
        </select>
        {role === 'finrota' && (
          <select className="select" style={{ width: 180 }} value={filterPartner} onChange={e => setFilterPartner(e.target.value)}>
            <option value="all">Tüm Partnerler</option>
            {store.partners.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        )}
        <div style={{ flex: 1 }}/>
        <span className="text-xs text-muted">{filtered.length} sonuç</span>
      </div>

      {view === 'kanban' ? (
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8 }}>
          {openStages.map(s => {
            const col = filtered.filter(o => o.stage === s);
            const colValue = col.reduce((sum,o) => sum + (o.estimatedValue||0), 0);
            return (
              <div key={s} style={{ minWidth: 280, flex: '1 1 280px' }}>
                <div style={{ padding: '10px 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderBottom: 'none', borderRadius: 'var(--r-md) var(--r-md) 0 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className={`badge badge-${s}`}>{t('stage.' + s)}</span>
                  <span className="text-xs text-muted">{col.length}</span>
                  <div style={{ flex: 1 }}/>
                  <span style={{ fontWeight: 600, fontSize: 12 }}>{fmt.money(colValue)}</span>
                </div>
                <div onDragOver={e => e.preventDefault()} onDrop={e => onDrop(e, s)} style={{ padding: 8, background: 'var(--bg-2)', border: '1px solid var(--border)', borderTop: 'none', borderRadius: '0 0 var(--r-md) var(--r-md)', minHeight: 400, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.map(o => {
                    const p = store.partners.find(x => x.id === o.partnerId);
                    return (
                      <div key={o.id} draggable onDragStart={e => onDragStart(e, o.id)} onDragEnd={onDragEnd} onClick={() => setEditing(o)}
                           className="card" style={{ padding: 12, cursor: 'grab' }}>
                        <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{o.companyName}</div>
                        <div className="text-xs text-muted" style={{ marginBottom: 6 }}>{o.contactName} · {o.sector}</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
                          {(o.products || []).map(code => {
                            const pr = store.products.find(p => p.code === code);
                            return pr && <span key={code} className="badge" style={{ background: pr.color + '22', color: pr.color, fontSize: 10 }}>{pr.name}</span>;
                          })}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--brand)' }}>{fmt.money(o.estimatedValue)}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span className="text-xs text-muted">%{o.probability}</span>
                            {role === 'finrota' && p && <span className="avatar avatar-sm" style={{ background: p.logoColor, fontSize: 10 }} title={p.name}>{p.logo}</span>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {col.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-3)', fontSize: 12 }}>Boş</div>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card">
          <table className="tbl">
            <thead><tr>
              <th>Firma</th>
              {role === 'finrota' && <th>Partner</th>}
              <th>Sektör</th><th>Aşama</th>
              <th style={{textAlign:'right'}}>Değer</th><th>Olasılık</th><th>Kapanış</th>
            </tr></thead>
            <tbody>
              {filtered.map(o => {
                const p = store.partners.find(x => x.id === o.partnerId);
                return (
                  <tr key={o.id} onClick={() => setEditing(o)}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{o.companyName}</div>
                      <div className="text-xs text-muted">{o.contactName}</div>
                    </td>
                    {role === 'finrota' && <td className="text-sm">{p?.name}</td>}
                    <td className="text-sm">{o.sector}</td>
                    <td><span className={`badge badge-${o.stage}`}>{t('stage.' + o.stage)}</span></td>
                    <td style={{textAlign:'right', fontWeight: 600}}>{fmt.money(o.estimatedValue)}</td>
                    <td><div className="pbar" style={{ maxWidth: 80 }}><div className="pbar-fill" style={{ width: `${o.probability}%` }}/></div></td>
                    <td className="text-sm">{fmt.date(o.expectedCloseDate)}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && <tr><td colSpan="7"><Empty title="Fırsat bulunamadı"/></td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {editing && <OpportunityDrawer opp={editing} onClose={() => setEditing(null)} role={role} currentUser={currentUser}/>}
      {showNew && <OpportunityDrawer onClose={() => setShowNew(false)} role={role} currentUser={currentUser} isNew/>}
    </div>
  );
};

const OpportunityDrawer = ({ opp, onClose, role, currentUser, isNew }) => {
  const store = useStore();
  const [form, setForm] = React.useState(opp || {
    partnerId: currentUser.partnerId || store.partners[0]?.id,
    companyName: '', contactName: '', contactEmail: '', contactPhone: '',
    sector: 'Finans', products: [], stage: 'lead', probability: 20,
    estimatedValue: 0, expectedCloseDate: new Date(Date.now() + 60*86400000).toISOString().slice(0,10),
    nextAction: '', nextActionDate: '', notes: '', activities: [],
  });
  const partner = store.partners.find(p => p.id === form.partnerId);

  const save = () => {
    if (!form.companyName) { toast('Firma adı gerekli', 'error'); return; }
    if (isNew) {
      actions.addOpportunity({ ...form, createdAt: new Date().toISOString().slice(0,10), activities: [{ type: 'created', at: new Date().toISOString().slice(0,10), userId: currentUser.id, note: 'Fırsat oluşturuldu' }] });
      toast('Fırsat oluşturuldu', 'success');
    } else {
      actions.updateOpportunity(opp.id, form);
      toast('Güncellendi', 'success');
    }
    onClose();
  };

  const toggleProduct = (code) => {
    setForm({ ...form, products: form.products.includes(code) ? form.products.filter(c => c !== code) : [...form.products, code] });
  };

  return (
    <Drawer open onClose={onClose} title={isNew ? t('opp.new') : form.companyName} subtitle={isNew ? 'Yeni fırsat kaydı' : `${t('stage.' + form.stage)} · %${form.probability}`}
      footer={<>
        <button className="btn btn-ghost" onClick={onClose}>{t('common.cancel')}</button>
        <button className="btn btn-primary" onClick={save}><Icon name="check" size={15}/>{t('common.save')}</button>
      </>}>
      <div style={{ display: 'grid', gap: 14 }}>
        {role === 'finrota' && isNew && (
          <div className="form-row"><label className="label">Partner</label>
            <select className="select" value={form.partnerId} onChange={e => setForm({ ...form, partnerId: e.target.value })}>
              {store.partners.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
        )}
        <div className="form-row"><label className="label">Firma adı</label><input className="input" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })}/></div>
        <div className="form-row-grid">
          <div className="form-row"><label className="label">İletişim kişisi</label><input className="input" value={form.contactName} onChange={e => setForm({ ...form, contactName: e.target.value })}/></div>
          <div className="form-row"><label className="label">Sektör</label>
            <select className="select" value={form.sector} onChange={e => setForm({ ...form, sector: e.target.value })}>
              {['Finans','Perakende','Üretim','Lojistik','Bilişim','E-ticaret','Gıda','Tekstil','Enerji','Sağlık'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row-grid">
          <div className="form-row"><label className="label">E-posta</label><input className="input" value={form.contactEmail} onChange={e => setForm({ ...form, contactEmail: e.target.value })}/></div>
          <div className="form-row"><label className="label">Telefon</label><input className="input" value={form.contactPhone} onChange={e => setForm({ ...form, contactPhone: e.target.value })}/></div>
        </div>
        <div className="form-row">
          <label className="label">Ürünler</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {store.products.map(p => {
              const on = form.products.includes(p.code);
              return <button key={p.id} onClick={() => toggleProduct(p.code)} className="chip" style={{ background: on ? p.color : 'transparent', color: on ? 'white' : p.color, borderColor: p.color }}>{p.name}</button>;
            })}
          </div>
        </div>
        <div className="form-row-grid">
          <div className="form-row"><label className="label">Aşama</label>
            <select className="select" value={form.stage} onChange={e => setForm({ ...form, stage: e.target.value })}>
              {['lead','qualified','demo','proposal','negotiation','won','lost'].map(s => <option key={s} value={s}>{t('stage.' + s)}</option>)}
            </select>
          </div>
          <div className="form-row"><label className="label">Kapanış olasılığı (%)</label>
            <input className="input" type="number" value={form.probability} onChange={e => setForm({ ...form, probability: +e.target.value })}/>
          </div>
        </div>
        <div className="form-row-grid">
          <div className="form-row"><label className="label">Tahmini değer (₺)</label>
            <input className="input" type="number" value={form.estimatedValue} onChange={e => setForm({ ...form, estimatedValue: +e.target.value })}/>
          </div>
          <div className="form-row"><label className="label">Beklenen kapanış</label>
            <input className="input" type="date" value={form.expectedCloseDate} onChange={e => setForm({ ...form, expectedCloseDate: e.target.value })}/>
          </div>
        </div>
        <div className="form-row-grid">
          <div className="form-row"><label className="label">Sonraki aksiyon</label><input className="input" value={form.nextAction || ''} onChange={e => setForm({ ...form, nextAction: e.target.value })}/></div>
          <div className="form-row"><label className="label">Aksiyon tarihi</label><input className="input" type="date" value={form.nextActionDate || ''} onChange={e => setForm({ ...form, nextActionDate: e.target.value })}/></div>
        </div>
        <div className="form-row"><label className="label">Notlar</label><textarea className="textarea" rows="3" value={form.notes || ''} onChange={e => setForm({ ...form, notes: e.target.value })}/></div>

        {!isNew && opp.activities && opp.activities.length > 0 && (
          <div>
            <div className="text-xs text-muted mb-2 font-semibold" style={{ letterSpacing: 0.04, textTransform: 'uppercase' }}>Aktivite Geçmişi</div>
            <div className="card">
              {opp.activities.slice().reverse().map((a, i) => (
                <div key={i} style={{ padding: 10, borderBottom: i < opp.activities.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', gap: 10 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 6, background: 'var(--brand-50)', color: 'var(--brand)', display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon name={a.type === 'stage' ? 'arrowRight' : a.type === 'call' ? 'phone' : a.type === 'email' ? 'mail' : 'target'} size={12}/></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5 }}>{a.note}</div>
                    <div className="text-xs text-muted">{fmt.date(a.at)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
};

window.OpportunitiesPage = OpportunitiesPage;
