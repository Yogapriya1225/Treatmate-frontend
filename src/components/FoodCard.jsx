import SafeImage from './SafeImage';
import { formatCurrency } from '../utils/formatCurrency';

const FoodCard = ({ item, onSelect }) => {
  const isVeg = item.foodType === 'veg' || item.foodType === 'vegan';

  return (
    <div className="card-interactive flex h-full flex-col overflow-hidden">
      <div className="relative h-40 w-full overflow-hidden bg-surface">
        <SafeImage
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
        <span
          className={`badge absolute left-3 top-3 bg-white/95 shadow-sm ${
            isVeg ? 'text-success' : 'text-red-600'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${isVeg ? 'bg-success' : 'bg-red-600'}`}
          />
          {isVeg ? 'Veg' : item.foodType === 'eggetarian' ? 'Egg' : 'Non-Veg'}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-bold text-charcoal">{item.name}</h4>
          <span className="shrink-0 text-sm font-extrabold text-charcoal">
            {formatCurrency(item.price)}
          </span>
        </div>
        {item.description && (
          <p className="mt-1.5 line-clamp-2 text-xs text-charcoal-muted">{item.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3 text-[11px] font-semibold text-charcoal-subtle">
          <span>{item.category}</span>
          {item.serves > 1 && <span className="text-brand">Serves {item.serves}</span>}
        </div>
        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="btn-secondary mt-3 w-full py-2 text-xs"
          >
            Add to Plan Idea
          </button>
        )}
      </div>
    </div>
  );
};

export default FoodCard;
