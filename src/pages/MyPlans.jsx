import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, CalendarHeart } from 'lucide-react';
import { groupService } from '../services/groupService';
import { useToast } from '../context/ToastContext';
import GroupPlanCard from '../components/GroupPlanCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

const MyPlans = () => {
  const toast = useToast();
  const [hosted, setHosted] = useState([]);
  const [joined, setJoined] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('all');

  const loadPlans = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await groupService.getMyPlans();
      setHosted(res.hosted || []);
      setJoined(res.joined || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlans();
  }, [loadPlans]);

  const handleShare = async (plan) => {
    const url = `${window.location.origin}/join/${plan.inviteCode}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Invite link copied!');
    } catch {
      toast.info(url);
    }
  };

  const allPlans = [
    ...hosted.map((p) => ({ ...p, _role: 'Host' })),
    ...joined.map((p) => ({ ...p, _role: 'Member' })),
  ];

  const filtered = allPlans.filter((p) => {
    if (tab === 'hosted') return p._role === 'Host';
    if (tab === 'joined') return p._role === 'Member';
    if (tab === 'upcoming') return !['booked', 'cancelled'].includes(p.status);
    if (tab === 'completed') return p.status === 'booked';
    if (tab === 'cancelled') return p.status === 'cancelled';
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand">Your Treats</p>
          <h1 className="mt-1 text-3xl font-extrabold text-charcoal">My Plans</h1>
          <p className="mt-1 text-sm text-charcoal-muted">
            Manage treats you host and groups you joined with friends.
          </p>
        </div>
        <Link to="/create-treat" className="btn-primary">
          <Plus className="h-4 w-4" /> Plan a New Treat
        </Link>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { key: 'all', label: `All (${allPlans.length})` },
          { key: 'hosted', label: `Hosted (${hosted.length})` },
          { key: 'joined', label: `Joined (${joined.length})` },
          { key: 'upcoming', label: 'Upcoming' },
          { key: 'completed', label: 'Completed' },
          { key: 'cancelled', label: 'Cancelled' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              tab === t.key
                ? 'bg-brand text-white shadow-sm'
                : 'bg-surface text-charcoal-light hover:bg-brand-light hover:text-brand'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-7">
        {loading ? (
          <LoadingSkeleton count={3} />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadPlans} />
        ) : filtered.length === 0 ? (
          <div className="card p-12 text-center">
            <CalendarHeart className="mx-auto h-10 w-10 text-brand" />
            <h3 className="mt-3 text-lg font-extrabold text-charcoal">No plans in this view</h3>
            <p className="mt-1 text-sm text-charcoal-muted">
              Create your first group treat and invite your hostel gang!
            </p>
            <Link to="/create-treat" className="btn-primary mt-5">
              Plan a Treat
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((plan) => (
              <GroupPlanCard
                key={`${plan._role}-${plan._id}`}
                plan={plan}
                role={plan._role}
                onShare={handleShare}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPlans;
