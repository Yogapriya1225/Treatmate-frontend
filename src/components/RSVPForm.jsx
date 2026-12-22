import { useState } from 'react';
import { Lock, AlertTriangle } from 'lucide-react';

const CUISINE_OPTIONS = [
  'North Indian',
  'South Indian',
  'Biryani',
  'Pizza',
  'Burgers',
  'Chinese',
  'Sandwiches',
  'Desserts & Cakes',
  'Beverages',
];

const RSVPForm = ({
  initialValues = {},
  onSubmit,
  submitting = false,
  submitLabel = 'Join & Save Preferences',
  isEditMode = false,
}) => {
  const [displayName, setDisplayName] = useState(initialValues.displayName || '');
  const [privateBudget, setPrivateBudget] = useState(
    initialValues.privateBudget !== null && initialValues.privateBudget !== undefined
      ? String(initialValues.privateBudget)
      : ''
  );
  const [foodPreference, setFoodPreference] = useState(initialValues.foodPreference || 'veg');
  const [jainPreference, setJainPreference] = useState(Boolean(initialValues.jainPreference));
  const [cuisinePreferences, setCuisinePreferences] = useState(
    initialValues.cuisinePreferences || []
  );
  const [cravings, setCravings] = useState(initialValues.cravings || '');
  const [allergiesText, setAllergiesText] = useState(
    Array.isArray(initialValues.allergies) ? initialValues.allergies.join(', ') : ''
  );
  const [restrictionsText, setRestrictionsText] = useState(
    Array.isArray(initialValues.dietaryRestrictions)
      ? initialValues.dietaryRestrictions.join(', ')
      : ''
  );
  const [error, setError] = useState('');

  const toggleCuisine = (cuisine) => {
    setCuisinePreferences((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!displayName.trim() || displayName.trim().length < 2) {
      setError('Please enter your display name (at least 2 characters).');
      return;
    }

    const parsedBudget = privateBudget.trim() === '' ? null : Number(privateBudget);
    if (parsedBudget !== null && (!Number.isFinite(parsedBudget) || parsedBudget < 0)) {
      setError('Please enter a valid spending limit in rupees.');
      return;
    }

    setError('');
    onSubmit({
      displayName: displayName.trim(),
      privateBudget: parsedBudget,
      foodPreference,
      jainPreference,
      cuisinePreferences,
      cravings: cravings.trim(),
      allergies: allergiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      dietaryRestrictions: restrictionsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      rsvpStatus: 'joined',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-text" htmlFor="rsvp-name">
            Your Name *
          </label>
          <input
            id="rsvp-name"
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="e.g. Rohan"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="label-text flex items-center gap-1" htmlFor="rsvp-budget">
            <Lock className="h-3 w-3 text-success" />
            Private Max Spending Limit (₹)
          </label>
          <input
            id="rsvp-budget"
            type="number"
            min="0"
            max="100000"
            value={privateBudget}
            onChange={(e) => setPrivateBudget(e.target.value)}
            placeholder="e.g. 250 (kept 100% private)"
            className="input-field"
          />
          <p className="mt-1 text-[11px] font-medium text-success">
            Never visible to the host or other friends.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-text" htmlFor="rsvp-diet">
            Food Preference
          </label>
          <select
            id="rsvp-diet"
            value={foodPreference}
            onChange={(e) => setFoodPreference(e.target.value)}
            className="input-field"
          >
            <option value="veg">Vegetarian</option>
            <option value="non-veg">Non-Vegetarian</option>
            <option value="eggetarian">Eggetarian</option>
            <option value="vegan">Vegan</option>
            <option value="any">No Preference (Any)</option>
          </select>
        </div>

        <div className="flex items-end pb-1">
          <label className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-surface/60 px-4 py-2.5 text-sm font-semibold text-charcoal transition hover:border-brand/50">
            <input
              type="checkbox"
              checked={jainPreference}
              onChange={(e) => setJainPreference(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-brand focus:ring-brand"
            />
            <span>Jain-friendly preference</span>
          </label>
        </div>
      </div>

      <div>
        <span className="label-text">Favorite Cuisines</span>
        <div className="flex flex-wrap gap-2">
          {CUISINE_OPTIONS.map((cuisine) => {
            const active = cuisinePreferences.includes(cuisine);
            return (
              <button
                key={cuisine}
                type="button"
                onClick={() => toggleCuisine(cuisine)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-brand bg-brand text-white'
                    : 'border-gray-200 bg-white text-charcoal-light hover:border-brand hover:text-brand'
                }`}
              >
                {cuisine}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="label-text" htmlFor="rsvp-cravings">
          Food Cravings (Optional)
        </label>
        <input
          id="rsvp-cravings"
          type="text"
          value={cravings}
          onChange={(e) => setCravings(e.target.value)}
          placeholder="e.g. Spicy biryani, chocolate truffle cake, cold coffee"
          className="input-field"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-text" htmlFor="rsvp-allergies">
            Allergies (comma separated)
          </label>
          <input
            id="rsvp-allergies"
            type="text"
            value={allergiesText}
            onChange={(e) => setAllergiesText(e.target.value)}
            placeholder="e.g. peanuts, dairy"
            className="input-field"
          />
        </div>
        <div>
          <label className="label-text" htmlFor="rsvp-restrictions">
            Other Dietary Notes
          </label>
          <input
            id="rsvp-restrictions"
            type="text"
            value={restrictionsText}
            onChange={(e) => setRestrictionsText(e.target.value)}
            placeholder="e.g. no mushrooms, less spicy"
            className="input-field"
          />
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          Always confirm severe allergies directly with the restaurant before placing an order.
        </span>
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5 text-sm">
        {submitting
          ? 'Saving...'
          : isEditMode
          ? 'Update My Preferences'
          : submitLabel}
      </button>
    </form>
  );
};

export default RSVPForm;
