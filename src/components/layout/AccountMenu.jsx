import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { bookmarksUrl } from '../../utils/urls';
import { openPreferences } from '../common/PreferencesModal';
import { useI18n } from '../../i18n/I18nContext';

function Avatar({ user, className }) {
  if (user.avatar) return <img src={user.avatar} alt="" className={className} referrerPolicy="no-referrer" />;
  const initial = Array.from(user.name || user.email || '?')[0];
  return <span className={className} aria-hidden="true">{initial}</span>;
}

/** Login button, or the reader's menu once signed in. */
export default function AccountMenu() {
  const { user, status, openLogin, logout } = useAuth();
  const toast = useToast();
  const { t } = useI18n();

  if (!user) {
    return (
      <div id="account" className="account">
        <button type="button" className="btn-login" onClick={openLogin} aria-label={t('topbar.login')} disabled={status === 'loading'}>
          <i className="bi bi-person-circle" /><span className="d-none d-sm-inline">{t('topbar.login')}</span>
        </button>
      </div>
    );
  }

  const first = (user.name || '').split(' ')[0];
  return (
    <div id="account" className="account">
      <div className="dropdown">
        <button type="button" className="account-btn" data-bs-toggle="dropdown" aria-expanded="false" aria-label={t('account.menu', { name: user.name })}>
          <Avatar user={user} className="avatar" /><span className="d-none d-md-inline">{first}</span><i className="bi bi-chevron-down small" />
        </button>
        <ul className="dropdown-menu dropdown-menu-end account-menu">
          <li className="account-head">
            <Avatar user={user} className="avatar avatar-lg" />
            <div className="min-w-0">
              <strong className="d-block text-truncate">{user.name}</strong>
              <span className="d-block text-truncate small text-body-secondary">{user.email}</span>
              {user.isDemo && <span className="demo-pill">{t('account.demo')}</span>}
            </div>
          </li>
          <li><Link className="dropdown-item" to={bookmarksUrl()}><i className="bi bi-bookmark me-2" />{t('account.saved')}</Link></li>
          <li><button type="button" className="dropdown-item" onClick={() => toast(t('account.notificationsSoon'))}><i className="bi bi-bell me-2" />{t('account.notifications')}</button></li>
          <li><button type="button" className="dropdown-item" onClick={openPreferences}><i className="bi bi-sliders me-2" />{t('account.prefs')}</button></li>
          <li><hr className="dropdown-divider" /></li>
          <li><button type="button" className="dropdown-item text-danger" onClick={logout}><i className="bi bi-box-arrow-right me-2" />{t('account.logout')}</button></li>
        </ul>
      </div>
    </div>
  );
}
