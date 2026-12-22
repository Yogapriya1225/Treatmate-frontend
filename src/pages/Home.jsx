import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  Home as HomeIcon,
  Layers,
  Lock,
  Users,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import Hero from '../components/Hero';
import RestaurantCard from '../components/RestaurantCard';
import SafeImage from '../components/SafeImage';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { restaurantService } from '../services/restaurantService';
import { CATEGORY_ITEMS } from '../utils/images';

const Home = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await restaurantService.getRestaurants();
        setRestaurants((res.restaurants || []).slice(0, 6));
      } catch {
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Food Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand">
              Cravings for the whole gang
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-charcoal sm:text-3xl">
              What&apos;s on everyone&apos;s mind?
            </h2>
          </div>
          <Link to="/explore" className="text-sm font-bold text-brand hover:underline">
            Explore all →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {CATEGORY_ITEMS.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigate(`/explore?cuisine=${encodeURIComponent(cat.query)}`)}
              className="group flex flex-col items-center rounded-2xl border border-transparent p-2.5 transition hover:border-brand/20 hover:bg-brand-light/40"
            >
              <div className="h-20 w-20 overflow-hidden rounded-full bg-surface shadow-sm ring-2 ring-white transition group-hover:scale-105 group-hover:ring-brand/30">
                <SafeImage src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
              </div>
              <span className="mt-2.5 text-center text-xs font-bold text-charcoal group-hover:text-brand">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Popular Sample Restaurants */}
      <section className="bg-surface/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">
                Student Favorites (Sample Catalog)
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-charcoal sm:text-3xl">
                Popular places near campus
              </h2>
            </div>
            <Link to="/explore" className="btn-secondary py-2">
              Browse Full Catalog
            </Link>
          </div>

          <div className="mt-7">
            {loading ? (
              <LoadingSkeleton count={3} />
            ) : restaurants.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {restaurants.map((rest) => (
                  <RestaurantCard
                    key={rest._id}
                    restaurant={rest}
                    onViewMenu={() => navigate(`/explore?restaurant=${rest._id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="card p-8 text-center">
                <p className="text-sm font-medium text-charcoal-muted">
                  Sample restaurants load automatically once the backend database is connected.
                </p>
                <Link to="/explore" className="btn-primary mt-4">
                  Open Explore Page
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. How TreatMate Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-brand">Simple 3-Step Flow</p>
          <h2 className="mt-1 text-2xl font-extrabold text-charcoal sm:text-3xl">
            How TreatMate works
          </h2>
          <p className="mt-2 text-sm text-charcoal-muted">
            Stop scrolling through 80 WhatsApp messages. One link brings everyone onto the same page.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              icon: Share2,
              title: 'Create & share one link',
              desc: 'Set the occasion, group size, host budget, date, and campus location. Share the unique invite link with friends.',
            },
            {
              step: '02',
              icon: SlidersHorizontal,
              title: 'Private RSVP & cravings',
              desc: 'Friends join as guests in seconds, pick Veg/Non-Veg/Jain, cravings, and submit a private max spending limit.',
            },
            {
              step: '03',
              icon: Sparkles,
              title: 'Get 3 smart plans & vote',
              desc: 'TreatMate computes the fair group budget internally and generates Dine Out, Hostel Order, and Mix options to vote on.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="card relative p-6">
                <span className="text-xs font-extrabold text-brand">STEP {item.step}</span>
                <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Three Planning Options */}
      <section className="bg-surface/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Every Vibe Covered</p>
            <h2 className="mt-1 text-2xl font-extrabold text-charcoal sm:text-3xl">
              Three smart ways to celebrate
            </h2>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Utensils,
                title: 'Dine Out',
                badge: 'Sit-down celebration',
                desc: 'Group-friendly restaurants and courtyard feasts that fit your effective per-person budget.',
                points: ['Table-style sharing platters', 'Estimated travel accounted for', 'Great for birthdays & farewells'],
              },
              {
                icon: HomeIcon,
                title: 'Hostel Order',
                badge: 'Zero travel hassle',
                desc: 'Single coordinated delivery of pizzas, biryani handis, or Chinese sharing boxes straight to the hostel.',
                points: ['Includes delivery & packaging', 'Perfect for post-exam nights', 'Easy to split & serve'],
              },
              {
                icon: Layers,
                title: 'Mix Plan',
                badge: 'Best of both worlds',
                desc: 'Combine a casual hangout dinner outside with an eggless celebration cake delivered back to your hostel.',
                points: ['Two experiences, one budget', 'Guaranteed celebration moment', 'Flexible for mixed cravings'],
              },
            ].map((opt) => {
              const Icon = opt.icon;
              return (
                <div key={opt.title} className="card-interactive flex flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="badge bg-brand-light text-brand">{opt.badge}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-charcoal">{opt.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{opt.desc}</p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-charcoal-light">
                    {opt.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why Students Love TreatMate + Trust & Safety */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand">
              Designed for Real Campus Life
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-charcoal sm:text-3xl">
              Why students love TreatMate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              Nobody likes feeling awkward about money in front of friends. TreatMate keeps
              individual spending limits private while still finding a delicious plan everyone can
              afford.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-surface p-4">
                <Lock className="h-5 w-5 text-success" />
                <h4 className="mt-2 text-sm font-extrabold text-charcoal">Zero Money Awkwardness</h4>
                <p className="mt-1 text-xs text-charcoal-muted">
                  Individual caps are used only on the server to compute the group budget.
                </p>
              </div>
              <div className="rounded-2xl bg-surface p-4">
                <Users className="h-5 w-5 text-brand" />
                <h4 className="mt-2 text-sm font-extrabold text-charcoal">2 to 20+ Friends</h4>
                <p className="mt-1 text-xs text-charcoal-muted">
                  Scales smoothly from a roommate pizza night to a full club farewell.
                </p>
              </div>
            </div>
          </div>

          {/* Trust & Safety — 3 Key Risks & Solutions */}
          <div className="card border-brand/20 bg-brand-light/40 p-6">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-charcoal">
              <ShieldAlert className="h-5 w-5 text-brand" />
              Trust, Privacy & Safety First
            </h3>
            <div className="mt-4 space-y-3.5 text-xs">
              <div className="rounded-xl bg-white p-3.5 shadow-sm">
                <p className="font-bold text-charcoal">1. Friends skipping invite links?</p>
                <p className="mt-1 text-charcoal-muted">
                  One-tap link copy, no forced registration for guest RSVP, and live &ldquo;X of Y
                  friends joined&rdquo; progress.
                </p>
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-sm">
                <p className="font-bold text-charcoal">2. Worried about budget privacy?</p>
                <p className="mt-1 text-charcoal-muted">
                  Private budgets are filtered server-side and never exposed to the host, friends,
                  or AI outputs.
                </p>
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-sm">
                <p className="font-bold text-charcoal">3. Dietary & allergy accuracy?</p>
                <p className="mt-1 text-charcoal-muted">
                  Preferences stay editable before checkout, allergy notes are clearly flagged, and
                  TreatMate never claims unverified allergy safety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-charcoal px-6 py-12 text-center text-white sm:px-12">
          <p className="text-xs font-bold uppercase tracking-wider text-brand">
            Ready for your next celebration?
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            One link. Three smart plans. Zero chaos.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300">
            Create your treat plan in under a minute and let everyone vote on Dine Out, Hostel
            Order, or Mix.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/create-treat" className="btn-primary px-7 py-3.5 text-base">
              Plan a Treat Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              View Campus Impact Model
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
