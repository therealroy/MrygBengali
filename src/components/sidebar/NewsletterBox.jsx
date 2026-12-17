import { useId, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { endpoints } from '../../api/endpoints';
import { useI18n } from '../../i18n/I18nContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Newsletter: POST /newsletter/subscribe with front-end validation first. */
export default function NewsletterBox() {
  const id = useId();
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState({ text: '', ok: true });

  const mutation = useMutation({
    mutationFn: endpoints.subscribe,
    onSuccess: (res) => {
      setMsg({ text: res?.message || t('newsletter.success'), ok: true });
      setEmail('');
    },
    onError: (err) => setMsg({ text: err.message, ok: false }),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setMsg({ text: t('newsletter.invalid'), ok: false });
      return;
    }
    mutation.mutate(email.trim());
  };

  return (
    <div className="widget newsletter">
      <h3><i className="bi bi-envelope-paper me-2" />{t('newsletter.title')}</h3>
      <p>{t('newsletter.text')}</p>
      <form className="newsletter-form" noValidate onSubmit={submit}>
        <label htmlFor={id} className="visually-hidden">{t('newsletter.label')}</label>
        <input
          type="email"
          id={id}
          className="form-control"
          placeholder={t('newsletter.placeholder')}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={msg.text ? !msg.ok : undefined}
        />
        <button type="submit" className="btn btn-gold w-100 mt-2" disabled={mutation.isPending}>
          {mutation.isPending ? t('newsletter.wait') : t('newsletter.subscribe')}
        </button>
        <div className="form-msg small mt-2" aria-live="polite" style={{ color: msg.ok ? '#7CDB8A' : '#FFB3BD' }}>{msg.text}</div>
      </form>
    </div>
  );
}
