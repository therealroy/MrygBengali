import { useNow } from '../../hooks/useNow';
import { timeAgo } from '../../utils/bn';

/** "১০ মিনিট আগে" / "10 minutes ago", kept up to date by the shared clock. */
export default function TimeAgo({ date }) {
  const now = useNow();
  if (!date) return null;
  return <time dateTime={new Date(date).toISOString()}>{timeAgo(date, now)}</time>;
}
