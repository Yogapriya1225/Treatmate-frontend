import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Leaf, X, Info, MapPin, Clock } from 'lucide-react';
import { restaurantService } from '../services/restaurantService';
import RestaurantCard from '../components/RestaurantCard';
import FoodCard from '../components/FoodCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';
import SafeImage from '../components/SafeImage';
import { formatCurrency } from '../utils/formatCurrency';

const CUISINES = ['All', 'North Indian', 'South Indian', 'Biryani', 'Pizza', 'Burgers', 'Chinese', 'Cakes'];

const ExploreFood = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [cuisine, setCuisine] = useState(searchParams.get('cuisine') || 'All');
  const [vegOnly, setVegOnly] = useState(false);
  const [priceRange, setPriceRange] = useState('');

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(false);

  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await restaurantService.getRestaurants({
        search: search.trim() || undefined,
        cuisine: cuisine !== 'All' ? cuisine : undefined,
        vegOnly: vegOnly ? 'true' : undefined,
        priceRange: priceRange || undefined,
      });
      setRestaurants(res.restaurants || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, cuisine, vegOnly, priceRange]);

  useEffect(() => {
    const timer = setTimeout(fetchRestaurants, 220);
    return () => clearTimeout(timer);
  }, [fetchRestaurants]);

  const openMenuModal = async (restaurant) => {
    setSelectedRestaurant(restaurant);
    setMenuLoading(true);
    setMenuItems([]);
    try {
      const res = await restaurantService.getMenu(restaurant._id);
      setMenuItems(res.menu || []);
    } catch {
      setMenuItems([]);
    } finally {
      setMenuLoading(false);
    }
  };

  // Auto-open restaurant modal if linked from Home
  useEffect(() => {
    const linkedId = searchParams.get('restaurant');
    if (linkedId && restaurants.length > 0 && !selectedRestaurant) {
      const found = restaurants.find((r) => r._id === linkedId);
      if (found) openMenuModal(found);
    }
  }, [searchParams, restaurants, selectedRestaurant]);

  const resetFilters = () => {
    setSearch('');
    setCuisine('All');
    setVegOnly(false);
    setPriceRange('');
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand">
            Sample Food Catalog
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-charcoal">
            Explore restaurants & group combos
          </h1>
          <p className="mt-1.5 text-sm text-charcoal-muted">
            Discover student-friendly places to plan your next outing or hostel party.
          </p>
        </div>
        <Link to="/create-treat" className="btn-primary">
          Plan a Group Treat
        </Link>
      </div>

      {/* Clear sample data banner */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <span>
          <strong>Sample Catalog Notice:</strong> Restaurants, addresses, and prices shown here are
          clearly labeled sample data for the TreatMate hackathon demo — no live Swiggy catalog or
          verified ratings are displayed.
        </span>
      </div>

      {/* Search & Filters */}
      <div className="card mt-6 space-y-4 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-subtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search restaurants, biryani, dosa, pizza..."
              className="input-field pl-10"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="input-field"
              aria-label="Filter by price range"
            >
              <option value="">All Price Ranges</option>
              <option value="₹">₹ — Budget Friendly</option>
              <option value="₹₹">₹₹ — Moderate</option>
              <option value="₹₹₹">₹₹₹ — Treat Splurge</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                vegOnly
                  ? 'border-success bg-success-light text-success'
                  : 'border-gray-200 bg-white text-charcoal-light hover:border-success/50'
              }`}
            >
              <Leaf className="h-4 w-4" />
              Pure Veg Only
            </button>
          </div>
        </div>

        {/* Cuisine chips */}
        <div className="flex flex-wrap items-center gap-2">
          {CUISINES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCuisine(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                cuisine === c
                  ? 'bg-brand text-white shadow-sm'
                  : 'bg-surface text-charcoal-light hover:bg-brand-light hover:text-brand'
              }`}
            >
              {c}
            </button>
          ))}
          {(search || cuisine !== 'All' || vegOnly || priceRange) && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-bold text-red-600 hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="mt-8">
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchRestaurants} />
        ) : restaurants.length === 0 ? (
          <div className="card p-10 text-center">
            <h3 className="text-lg font-extrabold text-charcoal">No matching venues found</h3>
            <p className="mt-1.5 text-sm text-charcoal-muted">
              Try adjusting your search or clearing the active filters.
            </p>
            <button type="button" onClick={resetFilters} className="btn-primary mt-4">
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((rest) => (
              <RestaurantCard
                key={rest._id}
                restaurant={rest}
                onViewMenu={openMenuModal}
              />
            ))}
          </div>
        )}
      </div>

      {/* Menu Modal */}
      {selectedRestaurant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/55 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl flex flex-col">
            <div className="relative h-44 shrink-0">
              <SafeImage
                src={selectedRestaurant.image}
                alt={selectedRestaurant.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedRestaurant(null)}
                className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-charcoal shadow hover:bg-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="badge bg-white/90 text-charcoal">Sample Menu</span>
                <h2 className="mt-1.5 text-2xl font-extrabold">{selectedRestaurant.name}</h2>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-gray-200">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {selectedRestaurant.address}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {selectedRestaurant.deliveryTime}
                  </span>
                  <span>{formatCurrency(selectedRestaurant.avgForTwo)} for two</span>
                </div>
              </div>
            </div>

            <div className="overflow-y-auto p-6">
              {menuLoading ? (
                <LoadingSkeleton count={3} />
              ) : menuItems.length === 0 ? (
                <p className="py-8 text-center text-sm text-charcoal-muted">
                  No menu items available for this sample venue.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {menuItems.map((item) => (
                    <FoodCard key={item._id} item={item} />
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                <p className="text-xs text-charcoal-subtle">
                  Want to order this with friends? Create a group plan so TreatMate fits everyone&apos;s budget.
                </p>
                <Link to="/create-treat" className="btn-primary">
                  Plan a Treat Here
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreFood;
