import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Sparkles, Info, ShoppingBag } from 'lucide-react';
import { recommendationService } from '../services/recommendationService';
import { participantService } from '../services/participantService';
import { useToast } from '../context/ToastContext';
import RecommendationCard from '../components/RecommendationCard';
import BudgetIndicator from '../components/BudgetIndicator';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

const Recommendations = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [regenerating, setRegenerating] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const loadRecommendations = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await recommendationService.getAll(groupId);
      setData(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [groupId]);

  useEffect(() => {
    loadRecommendations();
  }, [loadRecommendations]);

  const handleGenerate = async () => {
    setRegenerating(true);
    try {
      const res = await recommendationService.generate(groupId);
      toast.success(res.message || 'Generated 3 fresh plans!');
      await loadRecommendations();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setRegenerating(false);
    }
  };

  const handleVote = async (plan) => {
    setActionLoading(true);
    try {
      const res = await participantService.vote(groupId, plan._id);
      toast.success(res.message || 'Vote recorded!');
      await loadRecommendations();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleFinalize = async (plan) => {
    setActionLoading(true);
    try {
      if (String(data?.group?.selectedPlan) === String(plan._id)) {
        navigate(`/checkout/${groupId}`);
        return;
      }
      const res = await participantService.finalizePlan(groupId, plan._id);
      toast.success(res.message || 'Plan finalized!');
      navigate(`/checkout/${groupId}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <LoadingSkeleton variant="page" count={3} />;
  if (error || !data) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <ErrorMessage
          title="Could not load recommendations"
          message={error}
          onRetry={loadRecommendations}
        />
      </div>
    );
  }

  const { group, recommendations = [], budgetSummary, isHost, myVoteId, totalVotes, sourceType } =
    data;
  const maxVotes = Math.max(0, ...recommendations.map((r) => r.votes || 0));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            to={`/group/${groupId}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal-muted hover:text-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Group Dashboard
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold text-charcoal sm:text-3xl">
            Three smart plans for {group.groupName}
          </h1>
          <p className="mt-1 text-sm text-charcoal-muted">
            Recommended based on your group&apos;s preferences and budget.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={regenerating}
            className="btn-secondary py-2.5 text-xs"
          >
            <RefreshCw className={`h-4 w-4 ${regenerating ? 'animate-spin' : ''}`} />
            {regenerating ? 'Regenerating...' : 'Regenerate'}
          </button>
          {isHost && group.selectedPlan && (
            <Link to={`/checkout/${groupId}`} className="btn-primary py-2.5 text-xs">
              <ShoppingBag className="h-4 w-4" /> Proceed to Demo Checkout
            </Link>
          )}
        </div>
      </div>

      {/* Budget & Engine Notice */}
      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <BudgetIndicator budgetSummary={budgetSummary} />
        </div>
        <div className="card flex flex-col justify-between p-5 lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand">
              <Sparkles className="h-3.5 w-3.5" /> Recommendation Engine
            </div>
            <p className="mt-2 text-sm font-bold text-charcoal">
              {sourceType === 'gemini-ai'
                ? 'Powered by Google Gemini AI'
                : 'Powered by Demo Fallback Engine'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
              {sourceType === 'gemini-ai'
                ? 'Structured AI plans validated against your effective budget and sample catalog.'
                : 'Smart rule-based plans generated locally so TreatMate works smoothly even without an API key.'}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs">
            <span className="text-charcoal-muted">Total Group Votes</span>
            <span className="font-extrabold text-brand">{totalVotes || 0}</span>
          </div>
        </div>
      </div>

      {/* Sample disclaimer */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <span>
          Prices, restaurants, and availability estimates are sample data for demonstration. No
          individual participant budgets are disclosed here.
        </span>
      </div>

      {/* 3 Plan Cards */}
      {recommendations.length === 0 ? (
        <div className="card mt-8 p-12 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-brand" />
          <h2 className="mt-4 text-xl font-extrabold text-charcoal">
            No recommendations generated yet
          </h2>
          <p className="mt-1.5 text-sm text-charcoal-muted">
            Click below to generate Dine Out, Hostel Order, and Mix plans tailored to your group.
          </p>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={regenerating}
            className="btn-primary mt-5"
          >
            <Sparkles className="h-4 w-4" />
            {regenerating ? 'Generating...' : 'Generate 3 Smart Plans'}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {recommendations.map((plan) => (
            <RecommendationCard
              key={plan._id}
              plan={plan}
              isVoted={String(myVoteId) === String(plan._id)}
              isSelected={String(group.selectedPlan) === String(plan._id)}
              isLeading={maxVotes > 0 && plan.votes === maxVotes}
              isHost={isHost}
              onVote={handleVote}
              onFinalize={handleFinalize}
              actionLoading={actionLoading}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Recommendations;
