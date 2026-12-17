import ErrorState from './ErrorState';

/**
 * Renders a TanStack query's three states in one place:
 *   pending → skeleton, error → Bengali error with retry, success → children(data).
 */
export default function Async({ query, skeleton = null, errorTitle, compact = false, empty, children }) {
  if (query.isPending) return skeleton;
  if (query.isError && !query.data) {
    return <ErrorState title={errorTitle} error={query.error} onRetry={query.refetch} compact={compact} />;
  }
  const data = query.data;
  if (empty && Array.isArray(data?.items) && data.items.length === 0) return empty;
  return children(data);
}
