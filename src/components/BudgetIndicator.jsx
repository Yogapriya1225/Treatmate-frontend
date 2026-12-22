import { Lock, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const BudgetIndicator = ({ budgetSummary }) => {
  if (!budgetSummary) return null;

  const {
    hostTotalBudget = 0,
    effectiveBudget = 0,
    estimatedPerPerson = 0,
    submittedBudgetsCount = 0,
    participantCount = 1,
    budgetMode,
    statusMessage,
  } = budgetSummary;

  const pct = hostTotalBudget > 0 ? Math.min(100, Math.round((effectiveBudget / hostTotalBudget) * 100)) : 100;
  const isAdjusted = budgetMode === 'privacy-adjusted';

  return (
    <div className="card border-brand/20 bg-gradient-to-br from-brand-light/60 via-white to-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand">
            <Lock className="h-3.5 w-3.5" />
            Privacy-Safe Group Budget
          </div>
          <h3 className="mt-1 text-2xl font-extrabold text-charcoal">
            {formatCurrency(effectiveBudget)}
            <span className="ml-2 text-sm font-semibold text-charcoal-muted">
              (~{formatCurrency(estimatedPerPerson)}/person)
            </span>
          </h3>
        </div>
        <span
          className={`badge ${
            isAdjusted ? 'bg-amber-100 text-amber-800' : 'bg-success-light text-success'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          {isAdjusted ? 'Comfort-Adjusted' : 'Within Host Cap'}
        </span>
      </div>

      {/* Progress bar showing effective budget relative to host cap */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs font-semibold text-charcoal-muted">
          <span>Effective Limit</span>
          <span>Host Cap: {formatCurrency(hostTotalBudget)}</span>
        </div>
        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-brand transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-charcoal-muted">{statusMessage}</p>
      <p className="mt-2 text-[11px] font-medium text-charcoal-subtle">
        {submittedBudgetsCount} of {participantCount} friends have submitted private limits. Individual amounts are never shown to the host or other members.
      </p>
    </div>
  );
};

export default BudgetIndicator;
