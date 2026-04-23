// Announcements + Customers pages

const AnnouncementsPage = ({ role, currentUser }) => {
  const store = useStore();
  const [showNew, setShowNew] = React.useState(false);
  const sorted = [...store.announcements].sort((a,b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || new Date(b.publishedAt) - new Date(a.publishedAt));

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.announcements')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>Finrota'dan duyurular ve güncellemeler</div>
        </div>
        {role === 'finrota' && <button className="btn btn-primary" onClick={() => setShowNew(true)}><Icon name="plus" size={15}/>Duyuru Yayınla</button>}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {sorted.map(a => (
          <div key={a.id} className="card card-pad" style={{ padding: 20, position: 'relative', borderLeft: a.pinned ? '3px solid var(--brand)' : undefined }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--brand-50)', color: 'var(--brand)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Icon name="megaphone" size={18}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  {a.pinned && <span className="badge" style={{ background: 'var(--brand)', color: 'white' }}><Icon name="pin" size={10}/>Sabit</span>}
                  <div className="text-xs text-muted">{fmt.date(a.publishedAt)} · {a.author}</div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{a.title}</div>
                <div style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--text-2)' }}>{a.body}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showNew && (
        <Modal open onClose={() => setShowNew(false)} title="Yeni Duyuru" footer={<>
          <button className="btn btn-ghost" onClick={() => setShowNew(false)}>{t('common.cancel')}</button>
          <button className="btn btn-primary" onClick={() => {
            const title = document.getElementById('ann-title').value;
            const body = document.getElementById('ann-body').value;
            const pinned = document.getElementById('ann-pinned').checked;
            if (!title || !body) return;
            actions.addAnnouncement({ title, body, pinned, audience: 'all', author: currentUser.name });
            toast('Duyuru yayınlandı', 'success');
            setShowNew(false);
          }}>Yayınla</button>
        </>}>
          <div className="form-row"><label className="label">Başlık</label><input className="input" id="ann-title"/></div>
          <div className="form-row"><label className="label">İçerik</label><textarea className="textarea" id="ann-body" rows="6"/></div>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" id="ann-pinned"/> <span className="text-sm">Üste sabitle</span>
          </label>
        </Modal>
      )}
    </div>
  );
};

const CustomersPage = ({ role, currentUser }) => {
  const store = useStore();
  const partnerId = currentUser?.partnerId;
  const list = role === 'partner'
    ? store.customers.filter(c => c.partnerId === partnerId)
    : store.customers;

  const totalMrr = list.reduce((s, c) => s + (c.mrr || 0), 0);
  const totalContract = list.reduce((s, c) => s + (c.contractValue || 0), 0);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.customers')}</h1>
          <div className="text-xs text-muted" style={{ marginTop: 2 }}>Sözleşmesi aktif olan müşteriler</div>
        </div>
        {role === 'finrota' && <button className="btn btn-primary"><Icon name="plus" size={15}/>Müşteri Ekle</button>}
      </div>

      <div className="grid grid-3 gap-3 mb-4">
        <Kpi label="Aktif Müşteri" value={list.length} icon="building"/>
        <Kpi label="Toplam MRR" value={fmt.money(totalMrr)} icon="trending" accent="var(--success)" sub="Aylık tekrarlayan gelir"/>
        <Kpi label="Toplam Sözleşme" value={fmt.money(totalContract)} icon="dollar" sub="Yıllık bazda"/>
      </div>

      <div className="card">
        <table className="tbl">
          <thead>
            <tr>
              <th>Müşteri</th>
              {role === 'finrota' && <th>Partner</th>}
              <th>Ürünler</th>
              <th>İmza Tarihi</th>
              <th style={{ textAlign: 'right' }}>Sözleşme</th>
              <th style={{ textAlign: 'right' }}>MRR</th>
              <th>Durum</th>
            </tr>
          </thead>
          <tbody>
            {list.map(c => {
              const p = store.partners.find(x => x.id === c.partnerId);
              return (
                <tr key={c.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{c.companyName}</div>
                    <div className="text-xs text-muted">{c.contactName}</div>
                  </td>
                  {role === 'finrota' && <td className="text-sm">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="avatar avatar-sm" style={{ background: p?.logoColor }}>{p?.logo}</span>
                      {p?.name}
                    </div>
                  </td>}
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {c.products.map(code => {
                        const prod = store.products.find(p => p.code === code);
                        return prod && <span key={code} className="badge" style={{ background: prod.color + '20', color: prod.color }}>{prod.name}</span>;
                      })}
                    </div>
                  </td>
                  <td className="text-sm">{fmt.date(c.signedAt)}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{fmt.money(c.contractValue)}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{fmt.money(c.mrr)}</td>
                  <td><span className="badge badge-paid"><span className="badge-dot"/>Aktif</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

Object.assign(window, { AnnouncementsPage, CustomersPage });
