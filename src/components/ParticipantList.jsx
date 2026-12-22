import { Lock, CheckCircle2, Clock } from 'lucide-react';

const ParticipantList = ({ participants = [], totalExpected = 6 }) => {
  const joinedCount = participants.filter((p) => p.rsvpStatus !== 'declined').length;
  const pct = Math.min(100, Math.round((joinedCount / Math.max(totalExpected, 1)) * 100));

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-extrabold text-charcoal">Group Members</h3>
        <span className="badge bg-brand-light text-brand">
          {joinedCount} of {totalExpected} friends have joined
        </span>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface">
        <div
          className="h-full rounded-full bg-success transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-4 divide-y divide-gray-100">
        {participants.length === 0 ? (
          <p className="py-6 text-center text-sm text-charcoal-muted">
            No friends have joined yet. Share the invite link to get started!
          </p>
        ) : (
          participants.map((p) => (
            <div key={p._id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-sm font-extrabold text-brand">
                  {p.displayName?.charAt(0)?.toUpperCase() || '?'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-charcoal">{p.displayName}</span>
                    {p.isHost && (
                      <span className="rounded bg-charcoal px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                        Host
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-charcoal-muted">
                    <span className="capitalize">{p.foodPreference}</span>
                    {p.jainPreference && <span>• Jain</span>}
                    {p.cuisinePreferences?.length > 0 && (
                      <span>• {p.cuisinePreferences.slice(0, 2).join(', ')}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {p.hasSubmittedBudget ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-success-light px-2.5 py-1 text-[11px] font-semibold text-success">
                    <Lock className="h-3 w-3" /> Private limit set
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-charcoal-subtle">
                    <Clock className="h-3 w-3" /> No limit yet
                  </span>
                )}
                {p.rsvpStatus === 'joined' && (
                  <CheckCircle2 className="h-4 w-4 text-success" title="Joined" />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ParticipantList;
