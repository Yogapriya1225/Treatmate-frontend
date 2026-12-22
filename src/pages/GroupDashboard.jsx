import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Users,
  Copy,
  Share2,
  Sparkles,
  CheckCircle2,
  Settings,
  ShoppingBag,
  AlertTriangle,
  X,
  ArrowRight,
  ThumbsUp,
} from 'lucide-react';
import { groupService } from '../services/groupService';
import { participantService } from '../services/participantService';
import { recommendationService } from '../services/recommendationService';
import { useToast } from '../context/ToastContext';
import BudgetIndicator from '../components/BudgetIndicator';
import ParticipantList from '../components/ParticipantList';
import RSVPForm from '../components/RSVPForm';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';
import { formatCurrency } from '../utils/formatCurrency';

const GroupDashboard = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [generating, setGenerating] = useState(false);

  const [showPrefModal, setShowPrefModal] = useState(false);
  const [myPrefs, setMyPrefs] = useState(null);
  const [savingPrefs, setSavingPrefs] = useState(false);

  const [showEditGroup, setShowEditGroup] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [savingGroup, setSavingGroup] = useState(false);

  const loadGroup = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await groupService.getGroupById(groupId);
      setData(res);
      setEditForm({
        groupName: res.group.groupName,
        totalBudget: res.group.totalBudget,
        participantCount: res.group.participantCount,
        location: res.group.location,
        date: res.group.date,
        time: res.group.time,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [groupId]);

  useEffect(() => {
    loadGroup();
  }, [loadGroup]);

  const openMyPreferences = async () => {
    try {
      const res = await participantService.getMyPreferences(groupId);
      setMyPrefs(res.participant);
      setShowPrefModal(true);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSavePrefs = async (payload) => {
    setSavingPrefs(true);
    try {
      await participantService.updatePreferences(groupId, payload);
      toast.success('Your private preferences and budget were updated.');
      setShowPrefModal(false);
      loadGroup();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleSaveGroup = async (e) => {
    e.preventDefault();
    setSavingGroup(true);
    try {
      await groupService.updateGroup(groupId, {
        ...editForm,
        totalBudget: Number(editForm.totalBudget),
        participantCount: Number(editForm.participantCount),
      });
      toast.success('Group details updated.');
      setShowEditGroup(false);
      loadGroup();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingGroup(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const res = await recommendationService.generate(groupId);
      toast.success(res.message || 'Three smart plans generated!');
      navigate(`/group/${groupId}/recommendations`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <LoadingSkeleton variant="page" count={3} />;
  if (error || !data) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <ErrorMessage title="Unable to open group" message={error} onRetry={loadGroup} />
      </div>
    );
  }

  const {
    group,
    isHost,
    participants,
    budgetSummary,
    preferenceSummary,
    recommendationsCount,
    voteSummary,
    latestBooking,
  } = data;

  const inviteUrl = `${window.location.origin}/join/${group.inviteCode}`;

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      toast.success('Invitation link copied!');
    } catch {
      toast.info(inviteUrl);
    }
  };

  const shareInvite = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: group.groupName,
          text: `Join our ${group.occasion} treat on TreatMate!`,
          url: inviteUrl,
        });
      } catch {
        // dismissed
      }
    } else {
      copyInvite();
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header banner */}
      <div className="card overflow-hidden">
        <div className="flex flex-col justify-between gap-5 bg-gradient-to-r from-charcoal to-charcoal-light p-6 text-white lg:flex-row lg:items-center lg:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge bg-brand text-white">{group.occasion}</span>
              <span className="badge bg-white/15 capitalize text-white">{group.status}</span>
              {isHost && <span className="badge bg-white/15 text-white">You are Host</span>}
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold sm:text-3xl">{group.groupName}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-200">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-brand" /> {group.date} at {group.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand" /> {group.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-brand" /> {group.joinedCount} of{' '}
                {group.participantCount} joined
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={openMyPreferences}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <Settings className="h-4 w-4" /> My Preferences
            </button>
            {isHost && (
              <button
                type="button"
                onClick={() => setShowEditGroup(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                Edit Details
              </button>
            )}
            <button
              type="button"
              onClick={handleGenerate}
              disabled={generating}
              className="btn-primary py-2.5"
            >
              <Sparkles className="h-4 w-4" />
              {generating
                ? 'Generating 3 Plans...'
                : recommendationsCount > 0
                ? 'Regenerate Plans'
                : 'Generate Recommendations'}
            </button>
          </div>
        </div>

        {/* Invite link strip */}
        <div className="flex flex-col gap-3 border-t border-gray-100 bg-brand-light/40 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
              Share Invite Link ({group.inviteCode})
            </p>
            <p className="truncate text-xs font-semibold text-charcoal">{inviteUrl}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={copyInvite} className="btn-secondary py-2 text-xs">
              <Copy className="h-3.5 w-3.5" /> Copy Link
            </button>
            <button type="button" onClick={shareInvite} className="btn-primary py-2 text-xs">
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-7">
          <BudgetIndicator budgetSummary={budgetSummary} />
          <ParticipantList participants={participants} totalExpected={group.participantCount} />
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-5">
          {/* Quick Actions / Plan Status */}
          <div className="card p-5">
            <h3 className="text-base font-extrabold text-charcoal">AI Plans & Voting</h3>
            <div className="mt-3 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm">
                <span className="text-charcoal-muted">Recommendations</span>
                <span className="font-bold text-charcoal">
                  {recommendationsCount > 0 ? `${recommendationsCount} plans ready` : 'Not generated yet'}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm">
                <span className="inline-flex items-center gap-1.5 text-charcoal-muted">
                  <ThumbsUp className="h-4 w-4 text-brand" /> Votes cast
                </span>
                <span className="font-bold text-charcoal">{voteSummary?.totalVotes || 0}</span>
              </div>

              {recommendationsCount > 0 ? (
                <Link to={`/group/${group._id}/recommendations`} className="btn-primary w-full">
                  View 3 Smart Plans & Vote <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={generating}
                  className="btn-primary w-full"
                >
                  <Sparkles className="h-4 w-4" />
                  {generating ? 'Generating...' : 'Generate 3 Smart Plans'}
                </button>
              )}

              {group.selectedPlan && (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-success">
                    <CheckCircle2 className="h-4 w-4" /> Finalized Plan
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-charcoal">
                    {group.selectedPlan.title}
                  </p>
                  <p className="text-xs text-charcoal-muted">
                    {group.selectedPlan.planType} • Est.{' '}
                    {formatCurrency(group.selectedPlan.estimatedTotal)}
                  </p>
                  <Link
                    to={`/checkout/${group._id}`}
                    className="btn-primary mt-3 w-full bg-success hover:bg-green-800"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {latestBooking?.status === 'confirmed-demo'
                      ? 'View Demo Booking'
                      : 'Proceed to Demo Checkout'}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Group Preference Summary */}
          <div className="card p-5">
            <h3 className="text-base font-extrabold text-charcoal">Group Food Preferences</h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
              {Object.entries(preferenceSummary?.dietBreakdown || {})
                .filter(([, count]) => count > 0)
                .map(([diet, count]) => (
                  <div key={diet} className="rounded-xl bg-surface px-3 py-2 flex justify-between">
                    <span className="capitalize text-charcoal-muted">{diet}</span>
                    <span className="font-bold text-charcoal">{count}</span>
                  </div>
                ))}
              {preferenceSummary?.jainCount > 0 && (
                <div className="rounded-xl bg-green-50 px-3 py-2 flex justify-between text-success">
                  <span className="font-semibold">Jain-friendly</span>
                  <span className="font-bold">{preferenceSummary.jainCount}</span>
                </div>
              )}
            </div>

            {preferenceSummary?.topCuisines?.length > 0 && (
              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-subtle">
                  Popular Cuisines
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {preferenceSummary.topCuisines.map((c) => (
                    <span key={c.name} className="badge bg-brand-light text-brand">
                      {c.name} ({c.count})
                    </span>
                  ))}
                </div>
              </div>
            )}

            {preferenceSummary?.cravings?.length > 0 && (
              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-subtle">
                  Group Cravings
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {preferenceSummary.cravings.map((craving, i) => (
                    <span key={i} className="badge bg-surface text-charcoal-light">
                      {craving}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {preferenceSummary?.allergies?.length > 0 && (
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  <strong>Allergies flagged:</strong> {preferenceSummary.allergies.join(', ')}.
                  Confirm directly with the restaurant before ordering.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit My Preferences Modal */}
      {showPrefModal && myPrefs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/55 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-charcoal">
                Edit My Preferences & Private Limit
              </h2>
              <button
                type="button"
                onClick={() => setShowPrefModal(false)}
                className="rounded-lg p-1 text-charcoal-muted hover:bg-surface"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <RSVPForm
              initialValues={myPrefs}
              onSubmit={handleSavePrefs}
              submitting={savingPrefs}
              isEditMode
            />
          </div>
        </div>
      )}

      {/* Edit Group Modal (Host Only) */}
      {showEditGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/55 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-charcoal">Edit Treat Details</h2>
              <button
                type="button"
                onClick={() => setShowEditGroup(false)}
                className="rounded-lg p-1 text-charcoal-muted hover:bg-surface"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveGroup} className="space-y-4">
              <div>
                <label className="label-text">Group Name</label>
                <input
                  type="text"
                  className="input-field"
                  value={editForm.groupName || ''}
                  onChange={(e) => setEditForm((f) => ({ ...f, groupName: e.target.value }))}
                  required
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label-text">Total Host Budget (₹)</label>
                  <input
                    type="number"
                    min="100"
                    className="input-field"
                    value={editForm.totalBudget || ''}
                    onChange={(e) => setEditForm((f) => ({ ...f, totalBudget: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="label-text">Participants</label>
                  <input
                    type="number"
                    min="2"
                    max="100"
                    className="input-field"
                    value={editForm.participantCount || ''}
                    onChange={(e) =>
                      setEditForm((f) => ({ ...f, participantCount: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label-text">Date</label>
                  <input
                    type="date"
                    className="input-field"
                    value={editForm.date || ''}
                    onChange={(e) => setEditForm((f) => ({ ...f, date: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="label-text">Time</label>
                  <input
                    type="time"
                    className="input-field"
                    value={editForm.time || ''}
                    onChange={(e) => setEditForm((f) => ({ ...f, time: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="label-text">Location</label>
                <input
                  type="text"
                  className="input-field"
                  value={editForm.location || ''}
                  onChange={(e) => setEditForm((f) => ({ ...f, location: e.target.value }))}
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditGroup(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={savingGroup} className="btn-primary">
                  {savingGroup ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupDashboard;
