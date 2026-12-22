import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ title = 'Something went wrong', message, onRetry }) => {
  return (
    <div className="mx-auto my-8 max-w-lg rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center">
      <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
      <h3 className="mt-3 text-base font-extrabold text-charcoal">{title}</h3>
      {message && <p className="mt-1.5 text-sm text-charcoal-muted">{message}</p>}
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-secondary mt-4">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
