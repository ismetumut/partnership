// Support tickets (shared)
const SupportPage = ({ role, currentUser }) => {
  const store = useStore();
  const partnerId = currentUser?.partnerId;
  const list = role === 'partner'
    ? store.tickets.filter(t => t.partnerId === partnerId)
    : store.tickets;

  const [filter, setFilter] = React.useState('all');
  const [showNew, setShowNew] = React.useState(false);
  const [showDetail, setShowDetail] = React.useState(null);

  const filtered = list.filter(t => filter === 'all' || t.status === filter);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.support')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>{role === 'finrota' ? 'Partner destek talepleri' : 'Teknik, satış veya hakediş konularında destek talebi açın'}</div>
        </div>
        {role === 'partner' && <button className="btn btn-primary" onClick={() => setShowNew(true)}><Icon name="plus" size={15}/>{t('support.new')}</button>}
      </div>

      <div className="card" style={{ marginBottom: 12 }}>
        <div className="tabs" style={{ padding: '6px 10px' }}>
          {[
            { k: 'all', l: 'Tümü', n: list.length },
            { k: 'open', l: 'Açık', n: list.filter(t => t.status === 'open').length },
            { k: 'in-progress', l: 'İşlemde', n: list.filter(t => t.status === 'in-progress').length },
            { k: 'resolved', l: 'Çözüldü', n: list.filter(t => t.status === 'resolved').length },
          ].map(x => (
            <button key={x.k} className={`tab ${filter === x.k ? 'active' : ''}`} onClick={() => setFilter(x.k)}>{x.l} · {x.n}</button>
          ))}
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Konu</th>
              {role === 'finrota' && <th>Partner</th>}
              <th>Kategori</th>
              <th>Öncelik</th>
              <th>Durum</th>
              <th>Açılış</th>
              <th>Atanan</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? <tr><td colSpan="7"><Empty title="Destek talebi yok"/></td></tr> :
              filtered.map(tk => {
                const p = store.partners.find(x => x.id === tk.partnerId);
                const assigned = store.users.find(u => u.id === tk.assignedTo);
                return (
                  <tr key={tk.id} onClick={() => setShowDetail(tk)}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{tk.subject}</div>
                      <div className="text-xs text-muted">#{tk.id}</div>
                    </td>
                    {role === 'finrota' && <td className="text-sm">{p?.name}</td>}
                    <td><span className="badge badge-silver">{tk.category}</span></td>
                    <td><span className={`badge badge-${tk.priority}`}>{t('priority.' + tk.priority)}</span></td>
                    <td>
                      <span className={`badge ${tk.status === 'resolved' ? 'badge-paid' : tk.status === 'in-progress' ? 'badge-approved' : 'badge-pending'}`}>
                        {t('ticket.' + tk.status)}
                      </span>
                    </td>
                    <td className="text-sm">{fmt.date(tk.createdAt)}</td>
                    <td className="text-sm">{assigned?.name || '—'}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {showNew && (
        <Modal open onClose={() => setShowNew(false)} title={t('support.new')} footer={<>
          <button className="btn btn-ghost" onClick={() => setShowNew(false)}>{t('common.cancel')}</button>
          <button className="btn btn-primary" onClick={() => {
            const subj = document.getElementById('tk-subj').value;
            if (!subj) return;
            actions.createTicket({ partnerId, createdBy: currentUser.id, subject: subj, category: document.getElementById('tk-cat').value, priority: document.getElementById('tk-prio').value });
            toast('Destek talebi oluşturuldu', 'success');
            setShowNew(false);
          }}>Oluştur</button>
        </>}>
          <div className="form-row"><label className="label">{t('support.subject')}</label><input className="input" id="tk-subj"/></div>
          <div className="form-row-grid">
            <div className="form-row"><label className="label">{t('support.category')}</label>
              <select className="select" id="tk-cat"><option value="technical">Teknik</option><option value="sales">Satış</option><option value="billing">Hakediş</option><option value="other">Diğer</option></select>
            </div>
            <div className="form-row"><label className="label">{t('support.priority')}</label>
              <select className="select" id="tk-prio"><option value="low">Düşük</option><option value="medium" selected>Orta</option><option value="high">Yüksek</option></select>
            </div>
          </div>
          <div className="form-row"><label className="label">Açıklama</label><textarea className="textarea" rows="5"/></div>
        </Modal>
      )}

      {showDetail && (
        <Drawer open onClose={() => setShowDetail(null)} title={showDetail.subject} subtitle={`#${showDetail.id}`}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <span className="badge badge-silver">{showDetail.category}</span>
            <span className={`badge badge-${showDetail.priority}`}>{t('priority.' + showDetail.priority)}</span>
            <span className={`badge ${showDetail.status === 'resolved' ? 'badge-paid' : showDetail.status === 'in-progress' ? 'badge-approved' : 'badge-pending'}`}>{t('ticket.' + showDetail.status)}</span>
          </div>
          <div className="card card-pad mb-3">
            <div className="text-xs text-muted">Açılış</div>
            <div className="text-sm">{fmt.date(showDetail.createdAt)} · {store.users.find(u => u.id === showDetail.createdBy)?.name}</div>
            <div className="hr"/>
            <div className="text-xs text-muted">Atanan</div>
            <div className="text-sm">{store.users.find(u => u.id === showDetail.assignedTo)?.name || '—'}</div>
          </div>
          {role === 'finrota' && showDetail.status !== 'resolved' && (
            <div style={{ display: 'flex', gap: 8 }}>
              {showDetail.status === 'open' && <button className="btn btn-secondary" onClick={() => { actions.updateTicket(showDetail.id, { status: 'in-progress' }); setShowDetail({ ...showDetail, status: 'in-progress' }); toast('İşleme alındı', 'success'); }}>İşleme Al</button>}
              <button className="btn btn-success" onClick={() => { actions.updateTicket(showDetail.id, { status: 'resolved', resolvedAt: new Date().toISOString().slice(0,10) }); setShowDetail(null); toast('Çözüldü olarak işaretlendi', 'success'); }}>Çözüldü İşaretle</button>
            </div>
          )}
        </Drawer>
      )}
    </div>
  );
};

window.SupportPage = SupportPage;
