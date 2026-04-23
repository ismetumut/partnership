// Shared UI primitives

// ---------- Badge for stage ----------
const StageBadge = ({ stage }) => {
  const cls = { lead: 'badge-lead', qualified: 'badge-qualified', proposal: 'badge-proposal', negotiation: 'badge-negotiation', won: 'badge-won', lost: 'badge-lost' }[stage] || 'badge-lead';
  return <span className={`badge ${cls}`}><span className="badge-dot"/>{t('stage.' + stage)}</span>;
};

// ---------- Modal ----------
const Modal = ({ open, onClose, title, children, footer, width = 640 }) => {
  React.useEffect(() => {
    if (!open) return;
    const h = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" style={{ width }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="tb-icon-btn" onClick={onClose}><Icon name="close" size={18}/></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
};

// ---------- Drawer ----------
const Drawer = ({ open, onClose, title, subtitle, children, footer, width = 560 }) => {
  React.useEffect(() => {
    if (!open) return;
    const h = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <>
      <div className="drawer-scrim" onClick={onClose}/>
      <div className="drawer" style={{ width }}>
        <div className="drawer-header">
          <div>
            <div className="modal-title">{title}</div>
            {subtitle && <div className="text-xs text-muted mt-1">{subtitle}</div>}
          </div>
          <button className="tb-icon-btn" onClick={onClose}><Icon name="close" size={18}/></button>
        </div>
        <div className="drawer-body">{children}</div>
        {footer && <div className="drawer-footer">{footer}</div>}
      </div>
    </>
  );
};

// ---------- Toasts ----------
let toastId = 0;
const toastListeners = new Set();
let toasts = [];
const addToast = (text, kind = 'default') => {
  const id = ++toastId;
  toasts = [...toasts, { id, text, kind }];
  toastListeners.forEach(l => l());
  setTimeout(() => {
    toasts = toasts.filter(t => t.id !== id);
    toastListeners.forEach(l => l());
  }, 3500);
};
window.toast = addToast;

const ToastHost = () => {
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => {
    const l = () => force();
    toastListeners.add(l);
    return () => toastListeners.delete(l);
  }, []);
  return (
    <div className="toast-wrap">
      {toasts.map(t => <div key={t.id} className={`toast ${t.kind === 'success' ? 'toast-success' : t.kind === 'error' ? 'toast-error' : ''}`}>{t.text}</div>)}
    </div>
  );
};

// ---------- Empty state ----------
const Empty = ({ icon = 'inbox', title, subtitle }) => (
  <div className="empty">
    <div className="empty-icon"><Icon name={icon} size={32}/></div>
    <div style={{ fontWeight: 600, color: 'var(--text-2)' }}>{title}</div>
    {subtitle && <div className="text-xs mt-1">{subtitle}</div>}
  </div>
);

// ---------- Avatar ----------
const Avatar = ({ name, size = 'md', color }) => {
  const initials = (name || '?').split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase();
  return <span className={`avatar avatar-${size}`} style={color ? { background: color } : {}}>{initials}</span>;
};

// ---------- Utils ----------
const fmt = {
  money: (n, cur = '₺') => {
    if (n == null) return '—';
    if (n >= 1000000) return cur + (n/1000000).toFixed(2).replace(/\.?0+$/,'') + 'M';
    if (n >= 1000) return cur + (n/1000).toFixed(0) + 'K';
    return cur + n.toLocaleString('tr-TR');
  },
  moneyFull: n => n == null ? '—' : '₺' + n.toLocaleString('tr-TR'),
  date: d => {
    if (!d) return '—';
    const date = new Date(d);
    const lang = window.__lang || 'tr';
    return date.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  },
  dateShort: d => {
    if (!d) return '—';
    const date = new Date(d);
    return date.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' });
  },
  relTime: d => {
    if (!d) return '';
    const diff = (Date.now() - new Date(d).getTime()) / 1000;
    if (diff < 60) return 'şimdi';
    if (diff < 3600) return Math.floor(diff/60) + ' dk önce';
    if (diff < 86400) return Math.floor(diff/3600) + ' sa önce';
    if (diff < 604800) return Math.floor(diff/86400) + ' gün önce';
    return fmt.date(d);
  }
};

// ---------- Theme/lang setter (global) ----------
const applyPrefs = (prefs) => {
  document.documentElement.setAttribute('data-theme', prefs.theme || 'light');
  window.__lang = prefs.lang || 'tr';
};

Object.assign(window, { StageBadge, Modal, Drawer, ToastHost, Empty, Avatar, fmt, applyPrefs });
