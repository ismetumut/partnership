// New opportunity form (partner-only)
const NewOpportunity = ({ currentUser, onDone }) => {
  const store = useStore();
  const [f, setF] = React.useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    sector: '',
    companySize: '',
    estimatedValue: '',
    products: [],
    description: '',
    expectedCloseDate: '',
    currentSolution: '',
  });
  const [errors, setErrors] = React.useState({});

  const update = (patch) => setF({ ...f, ...patch });
  const toggleProduct = (code) => update({ products: f.products.includes(code) ? f.products.filter(p => p !== code) : [...f.products, code] });

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!f.companyName) errs.companyName = 'Zorunlu';
    if (!f.contactName) errs.contactName = 'Zorunlu';
    if (!f.contactEmail) errs.contactEmail = 'Zorunlu';
    if (f.products.length === 0) errs.products = 'En az bir ürün seçin';
    if (!f.estimatedValue) errs.estimatedValue = 'Zorunlu';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    actions.addOpportunity({
      ...f,
      estimatedValue: Number(f.estimatedValue),
      partnerId: currentUser.partnerId,
      stage: 'lead',
      activities: [{ type: 'created', by: currentUser.id, at: new Date().toISOString().slice(0,10), text: 'Fırsat oluşturuldu' }]
    });
    toast('Fırsat kaydedildi 🎉', 'success');
    onDone && onDone();
  };

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('opp.new')}</h1>
        <div className="text-xs text-muted" style={{ marginTop: 2 }}>Yeni bir müşteri fırsatı kaydedin. Finrota ekibi 24 saat içinde değerlendirip size dönüş yapacak.</div>
      </div>

      <form className="card card-pad" onSubmit={submit} style={{ padding: 24 }}>
        {/* Step 1: Company */}
        <Section title="1. Firma Bilgileri" icon="building">
          <div className="form-row"><label className="label label-req">{t('opp.company')}</label><input className="input" value={f.companyName} onChange={e => update({ companyName: e.target.value })}/>{errors.companyName && <div className="err-text">{errors.companyName}</div>}</div>
          <div className="form-row-grid">
            <div className="form-row"><label className="label label-req">{t('opp.sector')}</label>
              <select className="select" value={f.sector} onChange={e => update({ sector: e.target.value })}>
                <option value="">Seçin</option>
                {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-row"><label className="label">{t('opp.size')}</label>
              <select className="select" value={f.companySize} onChange={e => update({ companySize: e.target.value })}>
                <option value="">Seçin</option>
                {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </Section>

        {/* Step 2: Contact */}
        <Section title="2. İletişim" icon="user">
          <div className="form-row-grid">
            <div className="form-row"><label className="label label-req">{t('opp.contact_name')}</label><input className="input" value={f.contactName} onChange={e => update({ contactName: e.target.value })}/>{errors.contactName && <div className="err-text">{errors.contactName}</div>}</div>
            <div className="form-row"><label className="label label-req">{t('opp.contact_email')}</label><input className="input" type="email" value={f.contactEmail} onChange={e => update({ contactEmail: e.target.value })}/>{errors.contactEmail && <div className="err-text">{errors.contactEmail}</div>}</div>
          </div>
          <div className="form-row"><label className="label">{t('opp.contact_phone')}</label><input className="input" value={f.contactPhone} onChange={e => update({ contactPhone: e.target.value })} placeholder="+90 ..."/></div>
        </Section>

        {/* Step 3: Products */}
        <Section title="3. Ürün / Hizmet" icon="folder" sub="Hangi Finrota ürünleri ilgileniyor?">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {store.products.map(p => {
              const active = f.products.includes(p.code);
              return (
                <div key={p.id} onClick={() => toggleProduct(p.code)} style={{
                  padding: 14, border: `1.5px solid ${active ? p.color : 'var(--border)'}`,
                  borderRadius: 'var(--r-md)', cursor: 'pointer',
                  background: active ? p.color + '12' : 'var(--surface)',
                  transition: 'all 0.12s'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: p.color + '20', color: p.color, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 13 }}>{p.name[0]}</div>
                    {active && <div style={{ width: 18, height: 18, borderRadius: '50%', background: p.color, color: 'white', display: 'grid', placeItems: 'center' }}><Icon name="check" size={12}/></div>}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{p.name}</div>
                  <div className="text-xs text-muted" style={{ marginTop: 3, lineHeight: 1.4 }}>{p.desc}</div>
                </div>
              );
            })}
          </div>
          {errors.products && <div className="err-text" style={{ marginTop: 8 }}>{errors.products}</div>}
        </Section>

        {/* Step 4: Value & Needs */}
        <Section title="4. Değer & İhtiyaç" icon="target">
          <div className="form-row-grid">
            <div className="form-row"><label className="label label-req">{t('opp.value')}</label><input className="input" type="number" value={f.estimatedValue} onChange={e => update({ estimatedValue: e.target.value })} placeholder="250000"/>{errors.estimatedValue && <div className="err-text">{errors.estimatedValue}</div>}</div>
            <div className="form-row"><label className="label">{t('opp.close_date')}</label><input className="input" type="date" value={f.expectedCloseDate} onChange={e => update({ expectedCloseDate: e.target.value })}/></div>
          </div>
          <div className="form-row"><label className="label">{t('opp.current')}</label><input className="input" value={f.currentSolution} onChange={e => update({ currentSolution: e.target.value })} placeholder="Örn: Excel + banka portalları"/></div>
          <div className="form-row"><label className="label">{t('opp.description')}</label><textarea className="textarea" rows="4" value={f.description} onChange={e => update({ description: e.target.value })} placeholder="Müşterinin ihtiyacı, ağrı noktaları, karar süreci..."/></div>
        </Section>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
          <button type="button" className="btn btn-ghost" onClick={onDone}>{t('common.cancel')}</button>
          <button type="button" className="btn btn-secondary">{t('opp.save_draft')}</button>
          <button type="submit" className="btn btn-primary"><Icon name="check" size={15}/>{t('opp.submit')}</button>
        </div>
      </form>
    </div>
  );
};

const Section = ({ title, icon, sub, children }) => (
  <div style={{ marginBottom: 28 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
      <div style={{ width: 26, height: 26, borderRadius: 6, background: 'var(--brand-50)', color: 'var(--brand)', display: 'grid', placeItems: 'center' }}><Icon name={icon} size={14}/></div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{title}</div>
        {sub && <div className="text-xs text-muted">{sub}</div>}
      </div>
    </div>
    <div>{children}</div>
  </div>
);

Object.assign(window, { NewOpportunity, Section });
