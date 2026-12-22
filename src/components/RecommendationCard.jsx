import {
  CheckCircle2,
  Utensils,
  Home,
  Layers,
  Sparkles,
  ThumbsUp,
  AlertCircle,
} from 'lucide-react';
import SafeImage from './SafeImage';
import { formatCurrency } from '../utils/formatCurrency';
import { PLAN_TYPE_IMAGES } from '../utils/images';

const TYPE_META = {
  'Dine Out': { icon: Utensils, accent: 'bg-blue-50 text-blue-700' },
  'Hostel Order': { icon: Home, accent: 'bg-brand-light text-brand' },
  Mix: { icon: Layers, accent: 'bg-purple-50 text-purple-700' },
};

const RecommendationCard = ({
  plan,
  isVoted = false,
  isSelected = false,
  isLeading = false,
  isHost = false,
  onVote,
  onFinalize,
  actionLoading = false,
}) => {
  const meta = TYPE_META[plan.planType] || TYPE_META['Hostel Order'];
  const Icon = meta.icon;

  return (
    <div
      className={`card flex h-full flex-col overflow-hidden transition-all duration-200 ${
        isSelected
          ? 'border-2 border-success ring-2 ring-success/20'
          : isLeading
          ? 'border-brand/50 shadow-card-hover'
          : ''
      }`}
    >
      {/* Header image */}
      <div className="relative h-48 w-full overflow-hidden bg-surface">
        <SafeImage
          src={plan.image || PLAN_TYPE_IMAGES[plan.planType]}
          alt={plan.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className={`badge bg-white/95 shadow-sm ${meta.accent}`}>
            <Icon className="h-3.5 w-3.5" />
            {plan.planType}
          </span>
          {isLeading && (
            <span className="badge bg-brand text-white shadow-sm">Most Voted</span>
          )}
          {isSelected && (
            <span className="badge bg-success text-white shadow-sm">
              <CheckCircle2 className="h-3.5 w-3.5" /> Finalized
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-4 right-4 text-white">
          <p className="text-xs font-medium opacity-90">{plan.restaurantName}</p>
          <h3 className="text-lg font-extrabold leading-tight">{plan.title}</h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Price summary */}
        <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-charcoal-subtle">
              Estimated Total
            </p>
            <p className="text-xl font-extrabold text-charcoal">
              {formatCurrency(plan.estimatedTotal)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-charcoal-subtle">
              Per Person
            </p>
            <p className="text-base font-extrabold text-brand">
              {formatCurrency(plan.estimatedPerPerson)}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{plan.description}</p>

        {/* Source & compatibility pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="badge bg-brand-light text-brand">
            <Sparkles className="h-3 w-3" />
            {plan.sourceType === 'gemini-ai' ? 'Gemini AI' : 'Demo Fallback Engine'}
          </span>
          <span
            className={`badge ${
              plan.budgetCompatible
                ? 'bg-success-light text-success'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {plan.budgetCompatible ? 'Within Budget' : 'Check Budget'}
          </span>
          <span className="badge bg-surface text-charcoal-muted">{plan.cuisine}</span>
        </div>

        {/* Food items */}
        <div className="mt-4 border-t border-gray-100 pt-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-subtle">
            Included Items (Sample Prices)
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-charcoal-light">
            {(plan.foodItems || []).map((item, idx) => (
              <li key={idx} className="flex items-center justify-between gap-2">
                <span className="truncate">
                  {item.quantity}× {item.name}
                </span>
                <span className="shrink-0 font-semibold text-charcoal">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          {(plan.deliveryOrTravelCost > 0 || plan.packagingCost > 0) && (
            <div className="mt-2 flex items-center justify-between border-t border-dashed border-gray-200 pt-2 text-[11px] text-charcoal-muted">
              <span>
                {plan.planType === 'Dine Out' ? 'Est. Travel' : 'Est. Delivery & Packaging'}
              </span>
              <span className="font-semibold">
                {formatCurrency((plan.deliveryOrTravelCost || 0) + (plan.packagingCost || 0))}
              </span>
            </div>
          )}
        </div>

        {/* Why recommended */}
        {plan.reasons?.length > 0 && (
          <div className="mt-4 rounded-xl bg-brand-light/50 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wide text-brand">
              Why this plan fits
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-charcoal-light">
              {plan.reasons.slice(0, 3).map((r, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Dietary note */}
        <p className="mt-3 flex items-start gap-1.5 text-[11px] text-charcoal-subtle">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{plan.dietaryNotes}</span>
        </p>

        {/* Actions */}
        <div className="mt-auto pt-5">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-charcoal-muted">
            <span className="inline-flex items-center gap-1">
              <ThumbsUp className="h-3.5 w-3.5 text-brand" />
              {plan.votes || 0} {(plan.votes || 0) === 1 ? 'vote' : 'votes'}
            </span>
            {isVoted && <span className="font-bold text-success">Your current vote</span>}
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onVote?.(plan)}
              disabled={actionLoading}
              className={`w-full ${isVoted ? 'btn-secondary border-success text-success' : 'btn-secondary'}`}
            >
              <ThumbsUp className="h-4 w-4" />
              {isVoted ? 'Voted for This Plan' : 'Vote for This Plan'}
            </button>

            {isHost && onFinalize && (
              <button
                type="button"
                onClick={() => onFinalize(plan)}
                disabled={actionLoading}
                className="btn-primary w-full"
              >
                <CheckCircle2 className="h-4 w-4" />
                {isSelected ? 'Proceed to Demo Booking' : 'Select & Finalize Plan'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
