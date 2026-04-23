// Commissions (shared — partner sees own, finrota manages all)
const CommissionsPage = ({ role, currentUser }) => {
  const store = useStore();
  const [tab, setTab] = React.useState('all');
  const [period, setPeriod] = React.useState('all');

  const partnerId = currentUser?.partnerId;
  const list = role === 'partner'
    ? store.commissions.filter(c => c.partnerId === partnerId)
    : store.commissions;

  const filtered = list.filter(c => {
    if (tab !== 'all' && c.status !== tab) return false;
    if (period !== 'all' && c.period !== period) return false;
    return true;
  });

  const byStatus = { paid: 0, approved: 0, pending: 0 };
  list.forEach(c => byStatus[c.status] = (byStatus[c.status] || 0) + c.amount);

  const periods = [...new Set(list.map(c => c.period))].sort().reverse();

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.commissions')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>{role === 'finrota' ? 'Partner hakedişlerini yönetin, onaylayın ve ödeme durumunu takip edin' : 'Kazandığınız komisyonların dönem bazlı dökümü'}</div>
        </div>
        {role === 'finrota' && <button className="btn btn-primary"><Icon name="plus" size={15}/>Hakediş Ekle</button>}
      </div>

      {/* Summary cards */}
      <div className="grid grid-3 gap-3 mb-4">
        <Kpi label="Ödendi" value={fmt.money(byStatus.paid || 0)} icon="checkCircle" accent="var(--success)" sub={`${list.filter(c => c.status === 'paid').length} kayıt`}/>
        <Kpi label="Onaylandı (ödeme bekliyor)" value={fmt.money(byStatus.approved || 0)} icon="clock" accent="var(--info)" sub={`${list.filter(c => c.status === 'approved').length} kayıt`}/>
        <Kpi label="Beklemede" value={fmt.money(byStatus.pending || 0)} icon="alert" accent="var(--warning)" sub={`${list.filter(c => c.status === 'pending').length} kayıt`}/>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', padding: 10, gap: 10, alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
          <div className="tabs" style={{ border: 'none' }}>
            {[
              { k: 'all', l: 'Tümü' },
              { k: 'pending', l: 'Beklemede' },
              { k: 'approved', l: 'Onaylandı' },
              { k: 'paid', l: 'Ödendi' },
            ].map(x => (
              <button key={x.k} className={`tab ${tab === x.k ? 'active' : ''}`} onClick={() => setTab(x.k)}>{x.l}</button>
            ))}
          </div>
          <div style={{ flex: 1 }}/>
          <select className="select" style={{ width: 140 }} value={period} onChange={e => setPeriod(e.target.value)}>
            <option value="all">Tüm Dönemler</option>
            {periods.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <button className="btn btn-secondary btn-sm"><Icon name="download" size={14}/>PDF</button>
        </div>

        <table className="tbl">
          <thead>
            <tr>
              {role === 'finrota' && <th>Partner</th>}
              <th>Açıklama</th>
              <th>Dönem</th>
              <th style={{ textAlign: 'right' }}>Tutar</th>
              <th>Durum</th>
              <th>Ödeme Tarihi</th>
              {role === 'finrota' && <th style={{ textAlign: 'right' }}>İşlem</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? <tr><td colSpan="7"><Empty title="Kayıt yok"/></td></tr> :
            filtered.map(c => {
              const p = store.partners.find(x => x.id === c.partnerId);
              return (
                <tr key={c.id}>
                  {role === 'finrota' && <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="avatar avatar-sm" style={{ background: p?.logoColor }}>{p?.logo}</span>
                      <span className="text-sm">{p?.name}</span>
                    </div>
                  </td>}
                  <td className="text-sm">{c.description}</td>
                  <td className="text-sm mono">{c.period}</td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}>{fmt.moneyFull(c.amount)}</td>
                  <td><span className={`badge badge-${c.status}`}><span className="badge-dot"/>{t('commission.' + c.status)}</span></td>
                  <td className="text-sm text-muted">{c.paidAt ? fmt.date(c.paidAt) : '—'}</td>
                  {role === 'finrota' && <td style={{ textAlign: 'right' }}>
                    {c.status === 'pending' && <button className="btn btn-sm btn-success" onClick={() => { actions.updateCommission(c.id, { status: 'approved' }); toast('Onaylandı', 'success'); }}>Onayla</button>}
                    {c.status === 'approved' && <button className="btn btn-sm btn-primary" onClick={() => { actions.updateCommission(c.id, { status: 'paid', paidAt: new Date().toISOString().slice(0,10) }); toast('Ödeme kaydedildi', 'success'); }}>Ödedim</button>}
                    {c.status === 'paid' && <span className="text-xs text-muted">✓ Kapandı</span>}
                  </td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

window.CommissionsPage = CommissionsPage;
