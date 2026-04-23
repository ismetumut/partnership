// Partner Dashboard
const PartnerDashboard = ({ currentUser, onNav }) => {
  const store = useStore();
  const partnerId = currentUser.partnerId;
  const partner = store.partners.find(p => p.id === partnerId);
  const myOpps = store.opportunities.filter(o => o.partnerId === partnerId);
  const myCustomers = store.customers.filter(c => c.partnerId === partnerId);
  const myComs = store.commissions.filter(c => c.partnerId === partnerId);
  const announcements = store.announcements.slice(0, 3);

  const openOpps = myOpps.filter(o => !['won', 'lost'].includes(o.stage));
  const wonOpps = myOpps.filter(o => o.stage === 'won');
  const pipelineValue = openOpps.reduce((s, o) => s + (o.estimatedValue || 0), 0);
  const wonValue = wonOpps.reduce((s, o) => s + (o.estimatedValue || 0), 0);
  const q2Coms = myComs.filter(c => c.period === '2026-Q2').reduce((s, c) => s + c.amount, 0);
  const totalMrr = myCustomers.reduce((s, c) => s + (c.mrr || 0), 0);

  const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'won'];
  const stageCounts = stages.map(s => ({ s, n: myOpps.filter(o => o.stage === s).length, v: myOpps.filter(o => o.stage === s).reduce((a, o) => a + (o.estimatedValue||0), 0) }));
  const maxCount = Math.max(1, ...stageCounts.map(x => x.n));

  const upcoming = [...openOpps].sort((a, b) => new Date(a.expectedCloseDate) - new Date(b.expectedCloseDate)).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <div className="text-muted text-sm">{t('dash.welcome')}, {currentUser.name.split(' ')[0]}</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: '4px 0 0', letterSpacing: '-0.01em' }}>
            {partner?.name}
            <span className={`badge badge-${partner?.tier}`} style={{ marginLeft: 10, fontSize: 10 }}>{t('tier.' + partner?.tier)}</span>
          </h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={() => onNav('opportunities')}><Icon name="target" size={15}/>{t('nav.opportunities')}</button>
          <button className="btn btn-primary" onClick={() => onNav('new_opp')}><Icon name="plus" size={15}/>{t('nav.new_opp')}</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-4 gap-3">
        <Kpi label={t('dash.kpi.pipeline')} value={fmt.money(pipelineValue)} icon="trending" delta="+18%" deltaDir="up" sub={`${openOpps.length} açık fırsat`}/>
        <Kpi label={t('dash.kpi.won')} value={fmt.money(wonValue)} icon="checkCircle" sub={`${wonOpps.length} kazanıldı`} accent="var(--success)"/>
        <Kpi label={t('dash.kpi.commission')} value={fmt.money(q2Coms || 0)} icon="dollar" sub="Q2 hakediş" accent="var(--info)"/>
        <Kpi label={t('dash.kpi.mrr')} value={fmt.money(totalMrr)} icon="building" sub={`${myCustomers.length} aktif müşteri`}/>
      </div>

      {/* Pipeline + Announcements row */}
      <div className="grid gap-3 mt-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
        {/* Pipeline funnel */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">{t('dash.pipeline')}</div>
              <div className="card-subtitle">Aşamalara göre fırsat dağılımı</div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNav('opportunities')}>Tümünü gör <Icon name="arrowRight" size={13}/></button>
          </div>
          <div className="card-pad" style={{ paddingTop: 10 }}>
            {stageCounts.map(x => (
              <div key={x.s} style={{ display: 'grid', gridTemplateColumns: '130px 1fr 90px 80px', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <StageBadge stage={x.s}/>
                <div style={{ height: 8, background: 'var(--bg-2)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(x.n/maxCount)*100}%`, background: 'var(--brand)', borderRadius: 4, transition: 'width 0.3s' }}/>
                </div>
                <div className="text-sm text-2" style={{ textAlign: 'right' }}>{fmt.money(x.v)}</div>
                <div className="text-sm font-bold" style={{ textAlign: 'right' }}>{x.n} fırsat</div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">{t('dash.announcements')}</div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNav('announcements')}><Icon name="arrowRight" size={13}/></button>
          </div>
          <div style={{ maxHeight: 360, overflowY: 'auto' }}>
            {announcements.map(a => (
              <div key={a.id} style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                  {a.pinned && <Icon name="pin" size={12}/>}
                  <div className="text-xs text-muted">{fmt.date(a.publishedAt)} · {a.author}</div>
                </div>
                <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 4 }}>{a.title}</div>
                <div className="text-xs text-2" style={{ lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming + Recent */}
      <div className="grid gap-3 mt-3" style={{ gridTemplateColumns: '3fr 2fr' }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">{t('dash.recent_opps')}</div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNav('opportunities')}>Tümü <Icon name="arrowRight" size={13}/></button>
          </div>
          <table className="tbl">
            <thead><tr><th>Firma</th><th>Aşama</th><th style={{ textAlign: 'right' }}>Değer</th><th>Güncelleme</th></tr></thead>
            <tbody>
              {myOpps.slice(0, 6).map(o => (
                <tr key={o.id} onClick={() => onNav({ page: 'opportunities', focus: o.id })}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{o.companyName}</div>
                    <div className="text-xs text-muted">{o.sector}</div>
                  </td>
                  <td><StageBadge stage={o.stage}/></td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{fmt.money(o.estimatedValue)}</td>
                  <td className="text-xs text-muted">{fmt.relTime(o.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">{t('dash.upcoming')}</div>
          </div>
          <div>
            {upcoming.length === 0 ? <Empty title="Yaklaşan kapanış yok"/> : upcoming.map(o => {
              const days = Math.ceil((new Date(o.expectedCloseDate) - Date.now()) / 86400000);
              const urgent = days < 14;
              return (
                <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', borderBottom: '1px solid var(--border)', cursor: 'pointer' }} onClick={() => onNav({ page: 'opportunities', focus: o.id })}>
                  <div style={{ width: 4, height: 32, borderRadius: 2, background: urgent ? 'var(--danger)' : 'var(--brand)' }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{o.companyName}</div>
                    <div className="text-xs text-muted">{fmt.date(o.expectedCloseDate)} · {days > 0 ? `${days} gün kaldı` : 'Geçti'}</div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-2)' }}>{fmt.money(o.estimatedValue)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const Kpi = ({ label, value, icon, delta, deltaDir, sub, accent }) => (
  <div className="kpi">
    <div className="kpi-label">
      <span style={{ width: 22, height: 22, borderRadius: 5, background: accent ? `color-mix(in oklab, ${accent} 15%, var(--surface))` : 'var(--brand-50)', color: accent || 'var(--brand)', display: 'grid', placeItems: 'center' }}><Icon name={icon} size={13}/></span>
      {label}
    </div>
    <div className="kpi-value">{value}</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
      {delta && <span className={`kpi-delta ${deltaDir || ''}`}><Icon name={deltaDir === 'down' ? 'arrowDown' : 'arrowUp'} size={11}/>{delta}</span>}
      {sub && <span className="text-xs text-muted">{sub}</span>}
    </div>
  </div>
);

Object.assign(window, { PartnerDashboard, Kpi });
