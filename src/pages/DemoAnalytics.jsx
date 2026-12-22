import { useEffect, useState } from 'react';
import {
  BarChart3,
  Users,
  Sparkles,
  ShoppingBag,
  TrendingUp,
  Info,
  Repeat,
  Clock,
} from 'lucide-react';
import { groupService } from '../services/groupService';
import { formatCurrency } from '../utils/formatCurrency';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

const DemoAnalytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await groupService.getDemoAnalytics();
      setData(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingSkeleton variant="page" count={4} />;
  if (error || !data) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <ErrorMessage message={error} onRetry={load} />
      </div>
    );
  }

  const { liveData, hypotheticalModel } = data;
  const a = hypotheticalModel.assumptions;

  const liveCards = [
    { label: 'Plans Created', value: liveData.plansCreated, icon: Sparkles },
    { label: 'Participants Joined', value: liveData.participants, icon: Users },
    { label: 'Plans Selected', value: liveData.plansSelected, icon: BarChart3 },
    { label: 'Demo Bookings', value: liveData.completedDemoBookings, icon: ShoppingBag },
    { label: 'Repeat Hosts', value: liveData.repeatHosts, icon: Repeat },
    {
      label: 'Avg Planning Time',
      value: liveData.avgPlanningTimeMinutes > 0 ? `${liveData.avgPlanningTimeMinutes} min` : '—',
      icon: Clock,
    },
  ];

  const funnelRows = [
    ['Hostel Students', `${a.hostelStudents.toLocaleString('en-IN')} students`],
    ['Active Students (30%)', `${a.activeStudents} students`],
    ['Students per Group', `${a.studentsPerGroup}`],
    ['Weekly Active Groups', `${a.activeGroups} groups`],
    ['Plans per Group / Week', `${a.plansPerGroupPerWeek}`],
    ['Total Weekly Plans', `${a.totalWeeklyPlans} plans`],
    ['Assumed Average Order Value', formatCurrency(a.averageOrderValueINR)],
    ['Incremental Plans (25%)', `~${a.additionalWeeklyPlans} additional plans`],
    ['Assumed Combined Take Rate*', `${a.assumedTakeRatePercent}%`],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand">
          Hackathon Impact Dashboard
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-charcoal">
          Live Usage & Hypothetical Campus Model
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-charcoal-muted">
          Clearly separates real records stored in this database from hypothetical campus pilot
          projections.
        </p>
      </div>

      {/* Live Application Data */}
      <section className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <span className="badge bg-success-light text-success">Live Application Data</span>
          <span className="text-xs text-charcoal-muted">Measured directly from MongoDB</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {liveCards.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.label} className="card flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-charcoal-muted">{c.label}</p>
                  <p className="text-2xl font-extrabold text-charcoal">{c.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hypothetical Business Impact Model */}
      <section className="mt-12">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="badge bg-amber-100 text-amber-900">Hypothetical Projection</span>
          <span className="text-xs text-charcoal-muted">
            Illustrative campus pilot model — not verified Swiggy financial data
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card p-6 lg:col-span-7">
            <h2 className="text-lg font-extrabold text-charcoal">Campus Pilot Assumptions</h2>
            <div className="mt-4 divide-y divide-gray-100 text-sm">
              {funnelRows.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between py-2.5">
                  <span className="text-charcoal-muted">{label}</span>
                  <span className="font-bold text-charcoal">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-3xl bg-charcoal p-6 text-white shadow-card-hover">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand">
                <TrendingUp className="h-3.5 w-3.5" /> Hypothetical Weekly Upside
              </div>
              <p className="mt-4 text-4xl font-extrabold text-brand">
                {formatCurrency(hypotheticalModel.projectedAdditionalWeeklyRevenueINR)}
              </p>
              <p className="mt-1 text-sm text-gray-300">Projected additional weekly revenue</p>
              <div className="mt-5 rounded-xl bg-white/10 px-4 py-3 text-xs font-mono text-gray-100">
                {hypotheticalModel.formula}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
              <div className="flex items-center gap-2 font-extrabold">
                <Info className="h-4 w-4 text-amber-600" /> Important Disclosures
              </div>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-amber-900">
                {hypotheticalModel.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DemoAnalytics;
