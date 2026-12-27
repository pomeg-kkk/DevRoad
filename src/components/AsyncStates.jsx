import { LoaderCircle, AlertCircle, Inbox } from 'lucide-react';

export function Loading({ message = '불러오는 중입니다.' }) {
  return (
    <div className="async-state" role="status">
      <LoaderCircle className="spinner" size={30} />
      <p>{message}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="async-state error-state" role="alert">
      <AlertCircle size={30} />
      <p>{message}</p>

      {onRetry && (
        <button
          className="primary-button"
          onClick={onRetry}
          type="button"
        >
          다시 시도
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  message = '표시할 데이터가 없습니다.',
}) {
  return (
    <div className="async-state">
      <Inbox size={36} />
      <p>{message}</p>
    </div>
  );
}