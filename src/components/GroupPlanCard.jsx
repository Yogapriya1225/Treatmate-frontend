import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin, ArrowRight, Share2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const STATUS_STYLES = {
  planning: 'bg-blue-50 text-blue-700',
  recommended: 'bg-purple-50 text-purple-700',
  voting: 'bg-brand-light text-brand',
  finalized: 'bg-amber-50 text-amber-700',
  booked: 'bg-success-light text-success',
  cancelled: 'bg-red-50 text-red-700',
};

const GroupPlanCard = ({ plan, role = 'Host', onShare }) => {
  const statusClass = STATUS_STYLES[plan.status] || 'bg-surface text-charcoal-muted';
  const joined = plan.joinedCount ?? 1;

  return (
    <div className="card-interactive flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
            {plan.occasion}
          </span>
          <h3 className="mt-0.5 text-lg font-extrabold text-charcoal">{plan.groupName}</h3>
        </div>
        <span className={`badge capitalize ${statusClass}`}>{plan.status}</span>
      </div>

      <div className="mt-4 space-y-2 text-xs text-charcoal-muted">
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-brand" />
          <span>
            {plan.date} • {plan.time}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-brand" />
          <span className="truncate">{plan.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5 text-brand" />
          <span>
            {joined} of {plan.participantCount} friends joined • {role}
          </span>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-surface px-3.5 py-2.5 text-xs">
        <span className="text-charcoal-muted">Host Budget: </span>
        <span className="font-extrabold text-charcoal">{formatCurrency(plan.totalBudget)}</span>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-4">
        <Link to={`/group/${plan._id}`} className="btn-primary flex-1 py-2.5 text-xs">
          Open Dashboard <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        {onShare && (
          <button
            type="button"
            onClick={() => onShare(plan)}
            className="btn-secondary px-3 py-2.5"
            title="Copy invite link"
          >
            <Share2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default GroupPlanCard;
