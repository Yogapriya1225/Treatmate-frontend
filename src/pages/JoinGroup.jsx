import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { groupService } from '../services/groupService';
import { participantService } from '../services/participantService';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';
import RSVPForm from '../components/RSVPForm';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

const JoinGroup = () => {
  const { inviteCode } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();

  const [invite, setInvite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadInvite = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await groupService.getInviteDetails(inviteCode);
      setInvite(res.invite);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [inviteCode]);

  useEffect(() => {
    loadInvite();
  }, [loadInvite]);

  const handleJoin = async (payload) => {
    setSubmitting(true);
    try {
      const res = await participantService.joinGroup(inviteCode, payload);
      toast.success(res.message || 'You joined the group!');
      navigate(`/group/${res.groupId}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSkeleton variant="page" count={2} />;
  if (error || !invite) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12">
        <ErrorMessage
          title="Invitation Not Found"
          message={error || 'This invite link may be invalid or expired.'}
        />
        <div className="text-center">
          <Link to="/" className="btn-primary mt-2">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      {/* Event Preview Card */}
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-r from-brand to-orange-500 px-6 py-7 text-white sm:px-8">
          <span className="badge bg-white/20 text-white">{invite.occasion}</span>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{invite.groupName}</h1>
          <p className="mt-1 text-sm text-white/90">
            Hosted by <span className="font-bold">{invite.hostName}</span>
            {invite.hostCollege ? ` • ${invite.hostCollege}` : ''}
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid gap-3 rounded-2xl bg-surface p-4 text-sm sm:grid-cols-3">
            <div className="flex items-center gap-2 text-charcoal-light">
              <Calendar className="h-4 w-4 text-brand" />
              <span className="font-semibold">
                {invite.date} • {invite.time}
              </span>
            </div>
            <div className="flex items-center gap-2 text-charcoal-light">
              <MapPin className="h-4 w-4 text-brand" />
              <span className="truncate font-semibold">{invite.location}</span>
            </div>
            <div className="flex items-center gap-2 text-charcoal-light">
              <Users className="h-4 w-4 text-brand" />
              <span className="font-bold text-brand">
                {invite.joinedCount} of {invite.participantCount} joined
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-3.5 text-xs text-green-900">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            <span>
              <strong>Budget Privacy Guaranteed:</strong> Your maximum spending limit is stored
              privately on the server and never shown to the host or other friends.
            </span>
          </div>

          {invite.alreadyJoined ? (
            <div className="mt-6 rounded-2xl bg-brand-light p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
              <h2 className="mt-3 text-lg font-extrabold text-charcoal">
                You&apos;re already in this group!
              </h2>
              <p className="mt-1 text-sm text-charcoal-muted">
                Open the group dashboard to edit your preferences or vote on plans.
              </p>
              <Link to={`/group/${invite.groupId}`} className="btn-primary mt-4">
                Go to Group Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : !showForm ? (
            <div className="mt-7 text-center">
              <p className="text-sm text-charcoal-muted">
                No account required! Join as a guest in 30 seconds and share your cravings.
              </p>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="btn-primary mt-4 px-8 py-3.5 text-base"
              >
                Join This Treat <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="mt-7 border-t border-gray-100 pt-6">
              <h2 className="mb-4 text-lg font-extrabold text-charcoal">
                Your Preferences & Private Limit
              </h2>
              <RSVPForm
                initialValues={{
                  displayName: user?.name || '',
                  foodPreference: user?.preferences?.foodPreference || 'veg',
                  jainPreference: user?.preferences?.jainPreference || false,
                  cuisinePreferences: user?.preferences?.cuisines || [],
                }}
                onSubmit={handleJoin}
                submitting={submitting}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JoinGroup;
