import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  Share2,
  Sparkles,
  Utensils,
  Home,
  Layers,
  Cake,
  Briefcase,
  GraduationCap,
  Calendar,
  PartyPopper,
  HeartHandshake,
} from 'lucide-react';
import { groupService } from '../services/groupService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/formatCurrency';
import { estimatePerPerson } from '../utils/calculateBudget';

const OCCASIONS = [
  { label: 'Birthday', icon: Cake, desc: 'Cake, feast & surprises' },
  { label: 'Placement Celebration', icon: Briefcase, desc: 'Party for the big offer' },
  { label: 'Post-Exam Celebration', icon: GraduationCap, desc: 'Celebrate surviving finals' },
  { label: 'Weekend Outing', icon: Calendar, desc: 'Chill food trip with friends' },
  { label: 'Farewell', icon: HeartHandshake, desc: 'Memorable send-off dinner' },
  { label: 'Other', icon: PartyPopper, desc: 'Any campus excuse to eat' },
];

const DINING_OPTIONS = [
  { label: 'Dine Out', icon: Utensils, desc: 'Sit-down restaurant near campus' },
  { label: 'Order to Hostel', icon: Home, desc: 'Shared delivery to your hostel' },
  { label: 'Mix', icon: Layers, desc: 'Casual meal out + cake delivery' },
  { label: 'Let AI Decide', icon: Sparkles, desc: 'Compare all 3 smart options' },
];

const CreateTreat = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdGroup, setCreatedGroup] = useState(null);

  const [form, setForm] = useState({
    occasion: 'Birthday',
    groupName: '',
    participantCount: 6,
    totalBudget: 2000,
    date: '',
    time: '19:00',
    location: user?.hostel || user?.college || 'College Hostel',
    diningPreference: 'Let AI Decide',
  });

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const perPerson = estimatePerPerson(form.totalBudget, form.participantCount);

  const validateStep = () => {
    if (step === 2) {
      if (!form.groupName.trim() || form.groupName.trim().length < 2) {
        setError('Please give your treat group a catchy name.');
        return false;
      }
      if (Number(form.participantCount) < 2 || Number(form.participantCount) > 100) {
        setError('Group size must be between 2 and 100 participants.');
        return false;
      }
      if (Number(form.totalBudget) < 100) {
        setError('Total budget must be at least ₹100.');
        return false;
      }
      if (!form.date) {
        setError('Please select a date for the treat.');
        return false;
      }
      if (!form.location.trim()) {
        setError('Please enter your college or hostel location.');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(4, s + 1));
  };

  const handleCreate = async () => {
    setSubmitting(true);
    setError('');
    try {
      const res = await groupService.createGroup({
        ...form,
        groupName: form.groupName.trim(),
        participantCount: Number(form.participantCount),
        totalBudget: Number(form.totalBudget),
        location: form.location.trim(),
      });
      setCreatedGroup(res.group);
      toast.success('Treat plan created! Share the link with your friends.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const inviteUrl = createdGroup
    ? `${window.location.origin}/join/${createdGroup.inviteCode}`
    : '';

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      toast.success('Invitation link copied to clipboard!');
    } catch {
      toast.info('Copy this link: ' + inviteUrl);
    }
  };

  const shareInvite = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Join ${createdGroup.groupName} on TreatMate`,
          text: `Hey! Add your food cravings and private budget for our ${createdGroup.occasion} treat:`,
          url: inviteUrl,
        });
      } catch {
        // User dismissed share sheet
      }
    } else {
      copyInviteLink();
    }
  };

  if (createdGroup) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14">
        <div className="card p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-light text-success">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-charcoal">
            Your treat plan is live!
          </h1>
          <p className="mt-2 text-sm text-charcoal-muted">
            Share this link with your {createdGroup.participantCount} friends so they can RSVP and
            privately enter their comfort limit.
          </p>

          <div className="mt-6 rounded-2xl border border-brand/25 bg-brand-light/50 p-4 text-left">
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
              Unique Invitation Link
            </p>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={inviteUrl}
                className="input-field bg-white text-xs font-semibold"
              />
              <button type="button" onClick={copyInviteLink} className="btn-primary shrink-0 px-4">
                <Copy className="h-4 w-4" /> Copy
              </button>
            </div>
            <p className="mt-2 text-[11px] text-charcoal-muted">
              Invite Code: <span className="font-bold text-charcoal">{createdGroup.inviteCode}</span>
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={shareInvite} className="btn-secondary w-full">
              <Share2 className="h-4 w-4" /> Share Invite
            </button>
            <button
              type="button"
              onClick={() => navigate(`/group/${createdGroup._id}`)}
              className="btn-primary w-full"
            >
              Open Group Dashboard <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-brand">
          Step {step} of 4
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-charcoal">Plan a Group Treat</h1>
        <div className="mx-auto mt-4 flex max-w-md items-center gap-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className={`h-2 flex-1 rounded-full transition-all ${
                n <= step ? 'bg-brand' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="card p-6 sm:p-8">
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        {/* Step 1: Occasion */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-extrabold text-charcoal">What are we celebrating?</h2>
            <p className="mt-1 text-sm text-charcoal-muted">Pick an occasion to tailor the vibe.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {OCCASIONS.map((occ) => {
                const Icon = occ.icon;
                const active = form.occasion === occ.label;
                return (
                  <button
                    key={occ.label}
                    type="button"
                    onClick={() => updateField('occasion', occ.label)}
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-brand bg-brand-light ring-2 ring-brand/20'
                        : 'border-gray-200 bg-white hover:border-brand/50'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        active ? 'bg-brand text-white' : 'bg-surface text-charcoal-muted'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-charcoal">{occ.label}</p>
                      <p className="mt-0.5 text-xs text-charcoal-muted">{occ.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Group details */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-charcoal">Group details & budget</h2>
              <p className="mt-1 text-sm text-charcoal-muted">
                Tell us how many friends are joining and your maximum host budget.
              </p>
            </div>

            <div>
              <label className="label-text" htmlFor="group-name">
                Group Name *
              </label>
              <input
                id="group-name"
                type="text"
                value={form.groupName}
                onChange={(e) => updateField('groupName', e.target.value)}
                placeholder="e.g. Rohan's 21st Birthday Treat"
                className="input-field"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text" htmlFor="group-size">
                  Number of Participants *
                </label>
                <input
                  id="group-size"
                  type="number"
                  min="2"
                  max="100"
                  value={form.participantCount}
                  onChange={(e) => updateField('participantCount', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text" htmlFor="group-budget">
                  Total Host Budget (₹) *
                </label>
                <input
                  id="group-budget"
                  type="number"
                  min="100"
                  max="500000"
                  value={form.totalBudget}
                  onChange={(e) => updateField('totalBudget', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div className="rounded-xl bg-brand-light px-4 py-3 text-sm font-semibold text-charcoal">
              Estimated per-person budget:{' '}
              <span className="font-extrabold text-brand">{formatCurrency(perPerson)}</span>
              <span className="ml-2 text-xs font-normal text-charcoal-muted">
                (Auto-adjusts privately if friends set lower personal limits)
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text" htmlFor="group-date">
                  Date *
                </label>
                <input
                  id="group-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => updateField('date', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text" htmlFor="group-time">
                  Time *
                </label>
                <input
                  id="group-time"
                  type="time"
                  value={form.time}
                  onChange={(e) => updateField('time', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="label-text" htmlFor="group-location">
                College / Hostel Location *
              </label>
              <input
                id="group-location"
                type="text"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="e.g. Block B Hostel, Main Campus"
                className="input-field"
              />
            </div>
          </div>
        )}

        {/* Step 3: Dining preference */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-extrabold text-charcoal">How would you like to celebrate?</h2>
            <p className="mt-1 text-sm text-charcoal-muted">
              We&apos;ll still generate all 3 smart plans so your gang can compare & vote.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {DINING_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = form.diningPreference === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => updateField('diningPreference', opt.label)}
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-brand bg-brand-light ring-2 ring-brand/20'
                        : 'border-gray-200 bg-white hover:border-brand/50'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        active ? 'bg-brand text-white' : 'bg-surface text-charcoal-muted'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-charcoal">{opt.label}</p>
                      <p className="mt-0.5 text-xs text-charcoal-muted">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Review & Create */}
        {step === 4 && (
          <div>
            <h2 className="text-xl font-extrabold text-charcoal">Review your treat plan</h2>
            <p className="mt-1 text-sm text-charcoal-muted">
              Everything looks good? Create your group to get a shareable invite link.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl bg-surface p-5 text-sm">
              {[
                ['Occasion', form.occasion],
                ['Group Name', form.groupName],
                ['Group Size', `${form.participantCount} friends`],
                ['Host Total Budget', formatCurrency(form.totalBudget)],
                ['Est. Per Person', formatCurrency(perPerson)],
                ['Date & Time', `${form.date} at ${form.time}`],
                ['Location', form.location],
                ['Preference', form.diningPreference],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between gap-4 border-b border-gray-200/70 pb-2.5 last:border-0 last:pb-0">
                  <span className="text-charcoal-muted">{label}</span>
                  <span className="font-bold text-charcoal text-right">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer buttons */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="btn-secondary"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button type="button" onClick={nextStep} className="btn-primary px-6">
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCreate}
              disabled={submitting}
              className="btn-primary px-7"
            >
              <Sparkles className="h-4 w-4" />
              {submitting ? 'Creating Plan...' : 'Create Treat Plan'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateTreat;
