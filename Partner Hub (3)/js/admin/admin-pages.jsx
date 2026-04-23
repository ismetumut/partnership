// Finrota admin dashboard, partners list, approvals, reports

const FinrotaDashboard = ({ currentUser, onNav }) => {
  const store = useStore();
  const totalPipeline = store.opportunities.filter(o => !['won','lost'].includes(o.stage)).reduce((s,o) => s + (o.estimatedValue||0), 0);
  const wonYtd = store.opportunities.filter(o => o.stage === 'won').reduce((s,o) => s + (o.estimatedValue||0), 0);
  const totalMrr = store.customers.reduce((s,c) => s + (c.mrr||0), 0);
  const pendingCom = store.commissions.filter(c => c.status === 'pending').length;
  const openTickets = store.tickets.filter(t => t.status === 'open').length;
  const partnerCount = store.partners.length;

  // Per-partner performance
  const perf = store.partners.map(p => {
    const opps = store.opportunities.filter(o => o.partnerId === p.id);
    const won = opps.filter(o => o.stage === 'won').reduce((s,o) => s + (o.estimatedValue||0), 0);
    const pipe = opps.filter(o => !['won','lost'].includes(o.stage)).reduce((s,o) => s + (o.estimatedValue||0), 0);
    const custs = store.customers.filter(c => c.partnerId === p.id).length;
    return { ...p, won, pipe, custs, oppCount: opps.length };
  }).sort((a,b) => b.won - a.won);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <div className="text-muted text-sm">{t('dash.welcome')}, {currentUser.name.split(' ')[0]}</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: '4px 0 0' }}>Finrota Partner Operasyonları</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={() => onNav('approvals')}><Icon name="checkCircle" size={15}/>Onay Kuyruğu {pendingCom > 0 && <span className="badge" style={{ background: 'var(--brand)', color: 'white', marginLeft: 4 }}>{pendingCom}</span>}</button>
          <button className="btn btn-primary" onClick={() => onNav('partners')}><Icon name="plus" size={15}/>Yeni Partner</button>
        </div>
      </div>

      <div className="grid grid-4 gap-3">
        <Kpi label="Açık Pipeline" value={fmt.money(totalPipeline)} icon="trending" delta="+22%" deltaDir="up" sub={`${store.opportunities.filter(o => !['won','lost'].includes(o.stage)).length} fırsat`}/>
        <Kpi label="Kazanılan (YTD)" value={fmt.money(wonYtd)} icon="checkCircle" accent="var(--success)" sub={`${store.opportunities.filter(o => o.stage === 'won').length} anlaşma`}/>
        <Kpi label="Toplam MRR" value={fmt.money(totalMrr)} icon="building" accent="var(--info)" sub={`${store.customers.length} aktif müşteri`}/>
        <Kpi label="Aktif Partner" value={partnerCount} icon="users" sub={`${store.partners.filter(p => p.tier === 'gold').length} Gold tier`}/>
      </div>

      {/* Partner leaderboard */}
      <div className="grid gap-3 mt-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Partner Performansı</div>
              <div className="card-subtitle">Kazanılan anlaşma bazında sıralama</div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNav('partners')}>Tümü <Icon name="arrowRight" size={13}/></button>
          </div>
          <table className="tbl">
            <thead><tr><th>Partner</th><th>Tier</th><th style={{ textAlign: 'right' }}>Pipeline</th><th style={{ textAlign: 'right' }}>Kazanılan</th><th style={{ textAlign: 'right' }}>Müşteri</th></tr></thead>
            <tbody>
              {perf.map(p => (
                <tr key={p.id} onClick={() => onNav('partners')}>
                  <td><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span className="avatar avatar-md" style={{ background: p.logoColor }}>{p.logo}</span><div><div style={{ fontWeight: 600 }}>{p.name}</div><div className="text-xs text-muted">{p.city} · {p.type === 'integrator' ? 'Çözüm Ortağı' : 'Satış Partneri'}</div></div></div></td>
                  <td><span className={`badge badge-${p.tier}`}>{t('tier.' + p.tier)}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{fmt.money(p.pipe)}</td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--success)' }}>{fmt.money(p.won)}</td>
                  <td style={{ textAlign: 'right' }}>{p.custs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 12 }}>
            <div className="card-header"><div className="card-title">Bekleyen Aksiyonlar</div></div>
            <div>
              <ActionItem icon="dollar" label="Hakediş onayı" count={store.commissions.filter(c => c.status === 'pending').length} onClick={() => onNav('approvals')}/>
              <ActionItem icon="help" label="Açık destek talebi" count={openTickets} onClick={() => onNav('support')}/>
              <ActionItem icon="target" label="Yeni lead (bu hafta)" count={store.opportunities.filter(o => o.stage === 'lead').length} onClick={() => onNav('opportunities')}/>
              <ActionItem icon="chat" label="Okunmamış mesaj" count={3} onClick={() => onNav('messages')} last/>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Ürün Dağılımı</div></div>
            <div style={{ padding: 16 }}>
              {store.products.map(pr => {
                const count = store.opportunities.filter(o => (o.products||[]).includes(pr.code)).length;
                const pct = (count / Math.max(1, store.opportunities.length)) * 100;
                return (
                  <div key={pr.id} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600 }}>{pr.name}</span>
                      <span className="text-xs text-muted">{count} fırsat</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--bg-2)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: pr.color }}/>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionItem = ({ icon, label, count, onClick, last }) => (
  <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: last ? 'none' : '1px solid var(--border)', cursor: 'pointer' }}>
    <div style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--brand-50)', color: 'var(--brand)', display: 'grid', placeItems: 'center' }}><Icon name={icon} size={15}/></div>
    <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{label}</div>
    <span className="badge" style={{ background: count > 0 ? 'var(--brand)' : 'var(--bg-2)', color: count > 0 ? 'white' : 'var(--text-3)' }}>{count}</span>
  </div>
);

const PartnersPage = () => {
  const store = useStore();
  const [selected, setSelected] = React.useState(null);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.partners')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>Ekosistem partnerlerini yönetin</div>
        </div>
        <button className="btn btn-primary"><Icon name="plus" size={15}/>Yeni Partner</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
        {store.partners.map(p => {
          const opps = store.opportunities.filter(o => o.partnerId === p.id);
          const wonCount = opps.filter(o => o.stage === 'won').length;
          const openValue = opps.filter(o => !['won','lost'].includes(o.stage)).reduce((s,o) => s + (o.estimatedValue||0), 0);
          return (
            <div key={p.id} className="card" style={{ padding: 18, cursor: 'pointer' }} onClick={() => setSelected(p)}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div className="avatar avatar-lg" style={{ background: p.logoColor }}>{p.logo}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</div>
                  <div className="text-xs text-muted">{p.city} · Katılım: {fmt.date(p.joinedAt)}</div>
                  <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>
                    <span className={`badge badge-${p.tier}`}>{t('tier.' + p.tier)}</span>
                    <span className="badge badge-silver">{t('type.' + p.type)}</span>
                  </div>
                </div>
              </div>
              <div className="hr"/>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, textAlign: 'center' }}>
                <div><div style={{ fontWeight: 700, fontSize: 16 }}>{opps.length}</div><div className="text-xs text-muted">Fırsat</div></div>
                <div><div style={{ fontWeight: 700, fontSize: 16, color: 'var(--success)' }}>{wonCount}</div><div className="text-xs text-muted">Kazanıldı</div></div>
                <div><div style={{ fontWeight: 700, fontSize: 16 }}>%{p.commissionRate}</div><div className="text-xs text-muted">Komisyon</div></div>
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-2)' }}>
                Açık pipeline: <strong>{fmt.money(openValue)}</strong>
              </div>
            </div>
          );
        })}
      </div>

      {selected && <PartnerDrawer partner={selected} onClose={() => setSelected(null)}/>}
    </div>
  );
};

const PartnerDrawer = ({ partner, onClose }) => {
  const store = useStore();
  const opps = store.opportunities.filter(o => o.partnerId === partner.id);
  const coms = store.commissions.filter(c => c.partnerId === partner.id);
  const users = store.users.filter(u => u.partnerId === partner.id);
  const totalCom = coms.reduce((s,c) => s + c.amount, 0);

  return (
    <Drawer open onClose={onClose} title={partner.name} subtitle={`${t('type.' + partner.type)} · ${partner.city}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
        <div className="avatar avatar-lg" style={{ background: partner.logoColor, width: 56, height: 56, fontSize: 18 }}>{partner.logo}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: 6 }}><span className={`badge badge-${partner.tier}`}>{t('tier.' + partner.tier)}</span><span className="badge badge-silver">Komisyon %{partner.commissionRate}</span></div>
          <div className="text-xs text-muted" style={{ marginTop: 6 }}><a href={`https://${partner.website}`}>{partner.website}</a> · {partner.contactPhone}</div>
        </div>
      </div>

      <div className="grid grid-3 gap-3 mb-4">
        <Kpi label="Fırsat" value={opps.length} icon="target"/>
        <Kpi label="Kazanılan" value={opps.filter(o => o.stage === 'won').length} icon="checkCircle" accent="var(--success)"/>
        <Kpi label="Toplam Hakediş" value={fmt.money(totalCom)} icon="dollar" accent="var(--info)"/>
      </div>

      <div className="text-xs text-muted mb-2 font-semibold" style={{ letterSpacing: 0.04, textTransform: 'uppercase' }}>Kullanıcılar</div>
      <div className="card" style={{ marginBottom: 16 }}>
        {users.map((u, i) => (
          <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12, borderBottom: i < users.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <Avatar name={u.name} size="md"/>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div>
              <div className="text-xs text-muted">{u.title} · {u.email}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs text-muted mb-2 font-semibold" style={{ letterSpacing: 0.04, textTransform: 'uppercase' }}>Sertifikalar</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        {partner.certifications.map(c => <span key={c} className="badge badge-gold"><Icon name="award" size={10}/>{c}</span>)}
      </div>

      {partner.notes && <div className="card card-pad" style={{ fontSize: 13, color: 'var(--text-2)' }}>{partner.notes}</div>}
    </Drawer>
  );
};

const ApprovalsPage = () => {
  const store = useStore();
  const pending = store.commissions.filter(c => c.status === 'pending');
  const newOpps = store.opportunities.filter(o => o.stage === 'lead' && (o.activities || [])[0]?.type === 'created');

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.approvals')}</h1>
        <div className="text-xs text-muted" style={{ marginTop: 2 }}>Onayınızı bekleyen hakedişler ve yeni fırsat kayıtları</div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header"><div className="card-title">Hakediş Onayları ({pending.length})</div></div>
        <table className="tbl">
          <thead><tr><th>Partner</th><th>Açıklama</th><th>Dönem</th><th style={{textAlign:'right'}}>Tutar</th><th style={{textAlign:'right'}}>İşlem</th></tr></thead>
          <tbody>
            {pending.length === 0 ? <tr><td colSpan="5"><Empty icon="checkCircle" title="Tüm onaylar tamam!"/></td></tr> :
            pending.map(c => {
              const p = store.partners.find(x => x.id === c.partnerId);
              return (
                <tr key={c.id}>
                  <td><div style={{ display:'flex', alignItems:'center', gap:8 }}><span className="avatar avatar-sm" style={{ background: p?.logoColor }}>{p?.logo}</span>{p?.name}</div></td>
                  <td className="text-sm">{c.description}</td>
                  <td className="text-sm mono">{c.period}</td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}>{fmt.moneyFull(c.amount)}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-sm btn-ghost" onClick={() => toast('Reddedildi', 'error')}>Reddet</button>
                    <button className="btn btn-sm btn-success" onClick={() => { actions.updateCommission(c.id, { status: 'approved' }); toast('Onaylandı', 'success'); }}>Onayla</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Yeni Fırsat Kayıtları ({newOpps.length})</div></div>
        <table className="tbl">
          <thead><tr><th>Firma</th><th>Partner</th><th>Sektör</th><th style={{textAlign:'right'}}>Değer</th><th>Kayıt</th></tr></thead>
          <tbody>
            {newOpps.length === 0 ? <tr><td colSpan="5"><Empty icon="target" title="Yeni kayıt yok"/></td></tr> :
            newOpps.map(o => {
              const p = store.partners.find(x => x.id === o.partnerId);
              return (
                <tr key={o.id}>
                  <td><div style={{ fontWeight: 600 }}>{o.companyName}</div></td>
                  <td className="text-sm">{p?.name}</td>
                  <td className="text-sm">{o.sector}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{fmt.money(o.estimatedValue)}</td>
                  <td className="text-sm text-muted">{fmt.relTime(o.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ReportsPage = () => {
  const store = useStore();
  const byPartner = store.partners.map(p => {
    const opps = store.opportunities.filter(o => o.partnerId === p.id);
    return {
      name: p.name, color: p.logoColor,
      pipeline: opps.filter(o => !['won','lost'].includes(o.stage)).reduce((s,o) => s + (o.estimatedValue||0), 0),
      won: opps.filter(o => o.stage === 'won').reduce((s,o) => s + (o.estimatedValue||0), 0),
      count: opps.length,
    };
  });

  const sectorDist = {};
  store.opportunities.forEach(o => { sectorDist[o.sector] = (sectorDist[o.sector] || 0) + 1; });
  const sectors = Object.entries(sectorDist).sort((a,b) => b[1]-a[1]);
  const maxSector = Math.max(...sectors.map(s => s[1]));

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.reports')}</h1>
        <div className="text-xs text-muted" style={{ marginTop: 2 }}>Ekosistem performans raporları</div>
      </div>

      <div className="grid gap-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Partner Bazlı Performans</div></div>
          <div style={{ padding: 20 }}>
            {byPartner.map(p => {
              const max = Math.max(...byPartner.map(x => x.pipeline + x.won), 1);
              return (
                <div key={p.name} style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</span>
                    <span className="text-xs text-muted">{fmt.money(p.pipeline + p.won)}</span>
                  </div>
                  <div style={{ display: 'flex', height: 22, borderRadius: 4, overflow: 'hidden', background: 'var(--bg-2)' }}>
                    <div style={{ width: `${(p.won/max)*100}%`, background: 'var(--success)', display: 'grid', placeItems: 'center', color: 'white', fontSize: 11, fontWeight: 600 }}>{p.won > max * 0.08 && fmt.money(p.won)}</div>
                    <div style={{ width: `${(p.pipeline/max)*100}%`, background: p.color, display: 'grid', placeItems: 'center', color: 'white', fontSize: 11, fontWeight: 600 }}>{p.pipeline > max * 0.08 && fmt.money(p.pipeline)}</div>
                  </div>
                </div>
              );
            })}
            <div style={{ display: 'flex', gap: 14, fontSize: 11, color: 'var(--text-2)', marginTop: 12 }}>
              <span><span style={{ display:'inline-block', width: 10, height: 10, background: 'var(--success)', borderRadius: 2, marginRight: 4 }}/>Kazanılan</span>
              <span><span style={{ display:'inline-block', width: 10, height: 10, background: 'var(--brand)', borderRadius: 2, marginRight: 4 }}/>Açık Pipeline</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Sektör Dağılımı</div></div>
          <div style={{ padding: 20 }}>
            {sectors.map(([s, n]) => (
              <div key={s} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 500 }}>{s}</span>
                  <span className="text-xs text-muted">{n}</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg-2)', borderRadius: 3 }}>
                  <div style={{ width: `${(n/maxSector)*100}%`, height: '100%', background: 'var(--brand)', borderRadius: 3 }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { FinrotaDashboard, PartnersPage, ApprovalsPage, ReportsPage });
