import { useEffect, useState } from 'react';
import { Modal } from '../../lib/bootstrap';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useCategories } from '../../hooks/queries';
import { useI18n } from '../../i18n/I18nContext';

export const openPreferences = () => {
  const el = document.getElementById('prefsModal');
  if (el) Modal.getOrCreateInstance(el).show();
};

/** Favourite sections ("পছন্দের বিভাগ"): choose favourite sections → PUT /user/preferences. */
export default function PreferencesModal() {
  const { user, updatePreferences } = useAuth();
  const { t, catName } = useI18n();
  const { data } = useCategories();
  const toast = useToast();
  const [selected, setSelected] = useState([]);
  const [notifications, setNotifications] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSelected(user?.preferences?.categories || []);
    setNotifications(!!user?.preferences?.notifications);
  }, [user]);

  const toggle = (slug) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updatePreferences({ categories: selected, notifications });
      toast(t('prefs.saved'));
      Modal.getOrCreateInstance(document.getElementById('prefsModal')).hide();
    } catch (err) {
      toast(err.message || t('prefs.failed'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal fade" id="prefsModal" tabIndex={-1} aria-labelledby="prefsTitle" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content login-card prefs-card" onSubmit={save}>
          <button type="button" className="btn-close login-close" data-bs-dismiss="modal" aria-label={t('common.close')} />
          <h2 id="prefsTitle" className="login-title"><i className="bi bi-sliders me-2" />{t('account.prefs')}</h2>
          <p className="login-sub">{t('prefs.sub')}</p>
          <div className="prefs-grid" role="group" aria-label={t('footer.categories')}>
            {(data?.items || []).map((c) => (
              <label key={c.slug} className={`prefs-chip${selected.includes(c.slug) ? ' active' : ''}`}>
                <input type="checkbox" className="visually-hidden" checked={selected.includes(c.slug)} onChange={() => toggle(c.slug)} />
                <i className={`bi ${c.icon}`} aria-hidden="true" />{catName(c)}
              </label>
            ))}
          </div>
          <div className="form-check form-switch text-start mt-3">
            <input className="form-check-input" type="checkbox" role="switch" id="prefsNotify" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
            <label className="form-check-label" htmlFor="prefsNotify">{t('prefs.notify')}</label>
          </div>
          <button type="submit" className="btn btn-danger w-100 mt-3" disabled={saving}>
            {saving ? t('prefs.saving') : t('prefs.save')}
          </button>
        </form>
      </div>
    </div>
  );
}
