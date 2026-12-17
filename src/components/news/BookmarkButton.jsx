import { useMutation, useQueryClient } from '@tanstack/react-query';
import { endpoints } from '../../api/endpoints';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { qk, useBookmarks } from '../../hooks/queries';
import { useI18n } from '../../i18n/I18nContext';

/** Save / unsave an article (POST / DELETE /user/bookmarks). Asks to log in first. */
export default function BookmarkButton({ newsId, className = 'share-bookmark' }) {
  const { isAuthenticated, openLogin } = useAuth();
  const { t } = useI18n();
  const toast = useToast();
  const queryClient = useQueryClient();
  const { data } = useBookmarks(isAuthenticated);
  const saved = !!data?.items?.some((n) => n.id === newsId);

  const mutation = useMutation({
    mutationFn: () => (saved ? endpoints.removeBookmark(newsId) : endpoints.addBookmark(newsId)),
    onSuccess: () => {
      toast(saved ? t('bookmark.removed') : t('bookmark.added'));
      return queryClient.invalidateQueries({ queryKey: qk.bookmarks });
    },
    onError: (err) => toast(err.message || t('bookmark.failed')),
  });

  const onClick = () => {
    if (!isAuthenticated) {
      toast(t('bookmark.loginFirst'));
      openLogin();
      return;
    }
    mutation.mutate();
  };

  return (
    <button
      type="button"
      className={`${className}${saved ? ' is-saved' : ''}`}
      onClick={onClick}
      disabled={mutation.isPending}
      aria-pressed={saved}
      aria-label={saved ? t('bookmark.unsave') : t('bookmark.save')}
      title={saved ? t('bookmark.isSaved') : t('bookmark.saveShort')}
    >
      <i className={`bi ${saved ? 'bi-bookmark-fill' : 'bi-bookmark'}`} />
    </button>
  );
}
