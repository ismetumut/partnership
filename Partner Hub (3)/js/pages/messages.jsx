// Messages thread list + chat view (shared)
const MessagesPage = ({ role, currentUser }) => {
  const store = useStore();
  const partnerId = currentUser?.partnerId;
  const threads = role === 'partner'
    ? store.messageThreads.filter(t => t.partnerId === partnerId)
    : store.messageThreads;

  const sorted = [...threads].sort((a,b) => new Date(b.lastAt) - new Date(a.lastAt));
  const [selectedId, setSelectedId] = React.useState(sorted[0]?.id);
  const [text, setText] = React.useState('');
  const [showNew, setShowNew] = React.useState(false);
  const selected = threads.find(t => t.id === selectedId);
  const bodyRef = React.useRef();

  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [selectedId, selected?.messages?.length]);

  const send = () => {
    if (!text.trim() || !selected) return;
    actions.sendMessage(selected.id, currentUser.id, text);
    setText('');
  };

  return (
    <div style={{ height: 'calc(100vh - var(--topbar-h) - 48px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{t('nav.messages')}</h1>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}><Icon name="plus" size={15}/>{t('msg.new')}</button>
      </div>

      <div className="card" style={{ display: 'grid', gridTemplateColumns: '320px 1fr', height: 'calc(100% - 50px)', overflow: 'hidden' }}>
        {/* Thread list */}
        <div style={{ borderRight: '1px solid var(--border)', overflowY: 'auto' }}>
          {sorted.length === 0 && <Empty title="Henüz mesaj yok"/>}
          {sorted.map(thr => {
            const other = thr.participants.map(p => store.users.find(u => u.id === p)).find(u => u?.id !== currentUser.id);
            const last = thr.messages[thr.messages.length - 1];
            const partner = store.partners.find(p => p.id === thr.partnerId);
            return (
              <div key={thr.id} onClick={() => setSelectedId(thr.id)} style={{ padding: 14, borderBottom: '1px solid var(--border)', cursor: 'pointer', background: selectedId === thr.id ? 'var(--brand-50)' : 'transparent' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <Avatar name={role === 'finrota' ? (partner?.name || '') : (other?.name || '')} size="md" color={role === 'finrota' ? partner?.logoColor : undefined}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {role === 'finrota' ? partner?.name : other?.name}
                    </div>
                    <div className="text-xs text-muted">{fmt.relTime(thr.lastAt)}</div>
                  </div>
                </div>
                <div style={{ fontWeight: 500, fontSize: 12.5, marginBottom: 2 }}>{thr.subject}</div>
                <div className="text-xs text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{last?.text}</div>
              </div>
            );
          })}
        </div>

        {/* Chat area */}
        {selected ? (
          <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: 14, borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{selected.subject}</div>
                <div className="text-xs text-muted">
                  {selected.participants.map(pid => store.users.find(u => u.id === pid)?.name).filter(Boolean).join(' · ')}
                </div>
              </div>
            </div>
            <div ref={bodyRef} style={{ flex: 1, overflowY: 'auto', padding: 20, background: 'var(--bg)' }}>
              {selected.messages.map(m => {
                const u = store.users.find(u => u.id === m.from);
                const mine = m.from === currentUser.id;
                return (
                  <div key={m.id} style={{ display: 'flex', gap: 8, marginBottom: 12, justifyContent: mine ? 'flex-end' : 'flex-start' }}>
                    {!mine && <Avatar name={u?.name || '?'} size="sm"/>}
                    <div style={{ maxWidth: '70%' }}>
                      {!mine && <div className="text-xs text-muted" style={{ marginBottom: 2 }}>{u?.name}</div>}
                      <div style={{ padding: '10px 14px', borderRadius: mine ? '14px 14px 2px 14px' : '14px 14px 14px 2px', background: mine ? 'var(--brand)' : 'var(--surface)', color: mine ? 'white' : 'var(--text)', border: mine ? 'none' : '1px solid var(--border)', fontSize: 13.5, lineHeight: 1.5 }}>
                        {m.text}
                      </div>
                      <div className="text-xs text-muted" style={{ marginTop: 2, textAlign: mine ? 'right' : 'left' }}>{fmt.relTime(m.at)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ padding: 14, borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button className="tb-icon-btn"><Icon name="paperclip" size={18}/></button>
                <input className="input" placeholder={t('msg.placeholder')} value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}/>
                <button className="btn btn-primary" onClick={send}><Icon name="send" size={15}/>{t('common.send')}</button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', placeItems: 'center', color: 'var(--text-3)' }}>
            <div style={{ textAlign: 'center' }}>
              <Icon name="chat" size={48}/>
              <div style={{ marginTop: 8 }}>{t('msg.select')}</div>
            </div>
          </div>
        )}
      </div>

      {showNew && <NewMessageModal onClose={() => setShowNew(false)} role={role} currentUser={currentUser}/>}
    </div>
  );
};

const NewMessageModal = ({ onClose, role, currentUser }) => {
  const store = useStore();
  const [subject, setSubject] = React.useState('');
  const [text, setText] = React.useState('');
  const [targetPartnerId, setTargetPartnerId] = React.useState('');
  const [targetUserId, setTargetUserId] = React.useState('');

  const send = () => {
    if (!subject.trim() || !text.trim()) return;
    const partnerId = role === 'partner' ? currentUser.partnerId : targetPartnerId;
    const otherUserId = role === 'partner' ? 'u-fr-1' : targetUserId;
    if (!partnerId || !otherUserId) { toast('Alıcı seçin', 'error'); return; }
    actions.createThread({ partnerId, subject, participants: [currentUser.id, otherUserId], fromUserId: currentUser.id, text });
    toast('Mesaj gönderildi', 'success');
    onClose();
  };

  return (
    <Modal open onClose={onClose} title={t('msg.new')} footer={<>
      <button className="btn btn-ghost" onClick={onClose}>{t('common.cancel')}</button>
      <button className="btn btn-primary" onClick={send}><Icon name="send" size={15}/>{t('common.send')}</button>
    </>}>
      {role === 'finrota' && (
        <>
          <div className="form-row"><label className="label">Partner</label>
            <select className="select" value={targetPartnerId} onChange={e => setTargetPartnerId(e.target.value)}>
              <option value="">Seçin</option>
              {store.partners.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="form-row"><label className="label">Alıcı</label>
            <select className="select" value={targetUserId} onChange={e => setTargetUserId(e.target.value)}>
              <option value="">Seçin</option>
              {store.users.filter(u => u.partnerId === targetPartnerId).map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
        </>
      )}
      <div className="form-row"><label className="label">Konu</label><input className="input" value={subject} onChange={e => setSubject(e.target.value)}/></div>
      <div className="form-row"><label className="label">Mesaj</label><textarea className="textarea" rows="5" value={text} onChange={e => setText(e.target.value)}/></div>
    </Modal>
  );
};

window.MessagesPage = MessagesPage;
