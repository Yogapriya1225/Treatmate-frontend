import { Link } from 'react-router-dom';
import { UtensilsCrossed, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
                <UtensilsCrossed className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                Treat<span className="text-brand">Mate</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-300">
              One link. Everyone&apos;s preferences. Three smart plans. An AI-powered group food
              planner built for college treats, hostel orders, and campus celebrations.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-200">
              <ShieldCheck className="h-4 w-4 text-brand" />
              Swiggy Food for Thought 2.0 Hackathon Prototype (Demo Data Only)
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Product</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/explore" className="hover:text-brand">
                  Explore Food
                </Link>
              </li>
              <li>
                <Link to="/create-treat" className="hover:text-brand">
                  Plan a Treat
                </Link>
              </li>
              <li>
                <Link to="/my-plans" className="hover:text-brand">
                  My Plans
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-brand">
                  Campus Impact Model
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Trust & Safety</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-300">
              <li>Private spending limits stay hidden</li>
              <li>No real Swiggy transactions made</li>
              <li>Sample menu prices clearly labeled</li>
              <li>Confirm allergies directly with venues</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} TreatMate — Built for Swiggy Food for Thought 2.0.</p>
          <p>Independent hackathon project. Not affiliated with or endorsed by Swiggy.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
