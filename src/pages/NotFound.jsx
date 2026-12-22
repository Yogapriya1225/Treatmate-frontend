import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';

const NotFound = () => (
  <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-brand">
      <UtensilsCrossed className="h-8 w-8" />
    </div>
    <h1 className="mt-5 text-4xl font-extrabold text-charcoal">404</h1>
    <p className="mt-2 text-sm text-charcoal-muted">
      We couldn&apos;t find that page. Maybe the treat moved to another hostel block!
    </p>
    <Link to="/" className="btn-primary mt-6">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
