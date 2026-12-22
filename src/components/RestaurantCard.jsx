import { Clock, MapPin, Leaf } from 'lucide-react';
import SafeImage from './SafeImage';
import { formatCurrency } from '../utils/formatCurrency';

const RestaurantCard = ({ restaurant, onViewMenu }) => {
  return (
    <div
      onClick={() => onViewMenu?.(restaurant)}
      className={`card-interactive group flex h-full flex-col overflow-hidden ${
        onViewMenu ? 'cursor-pointer' : ''
      }`}
    >
      <div className="relative h-44 w-full overflow-hidden bg-surface">
        <SafeImage
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {restaurant.sampleData && (
            <span className="badge bg-white/95 text-charcoal-light shadow-sm">Sample Menu</span>
          )}
          {restaurant.isVegOnly && (
            <span className="badge bg-success text-white shadow-sm">
              <Leaf className="h-3 w-3" /> Pure Veg
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <span className="rounded-lg bg-black/45 px-2 py-0.5 text-xs font-bold backdrop-blur-sm">
            {restaurant.priceRange} • {formatCurrency(restaurant.avgForTwo)} for 2
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-black/45 px-2 py-0.5 text-xs font-semibold backdrop-blur-sm">
            <Clock className="h-3 w-3" /> {restaurant.deliveryTime}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-extrabold text-charcoal group-hover:text-brand transition">
          {restaurant.name}
        </h3>
        <p className="mt-0.5 text-xs font-semibold text-brand">{restaurant.cuisine}</p>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal-muted">
          {restaurant.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3 mt-4">
          <span className="inline-flex items-center gap-1 truncate text-[11px] text-charcoal-subtle">
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{restaurant.address}</span>
          </span>
          {onViewMenu && (
            <span className="ml-2 shrink-0 text-xs font-bold text-brand">View Menu →</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
