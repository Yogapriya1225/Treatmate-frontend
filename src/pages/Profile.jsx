import { useState } from 'react';
import { Save, UserCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import { useToast } from '../context/ToastContext';

const CUISINES = [
  'North Indian',
  'South Indian',
  'Biryani',
  'Pizza',
  'Burgers',
  'Chinese',
  'Sandwiches',
  'Desserts & Cakes',
];

const Profile = () => {
  const { user, updateUser } = useAuth();
  const toast = useToast();

  const [name, setName] = useState(user?.name || '');
  const [college, setCollege] = useState(user?.college || '');
  const [hostel, setHostel] = useState(user?.hostel || '');
  const [foodPreference, setFoodPreference] = useState(
    user?.preferences?.foodPreference || 'any'
  );
  const [jainPreference, setJainPreference] = useState(
    Boolean(user?.preferences?.jainPreference)
  );
  const [cuisines, setCuisines] = useState(user?.preferences?.cuisines || []);
  const [allergiesText, setAllergiesText] = useState(
    (user?.preferences?.allergies || []).join(', ')
  );
  const [restrictionsText, setRestrictionsText] = useState(
    (user?.preferences?.dietaryRestrictions || []).join(', ')
  );
  const [saving, setSaving] = useState(false);

  const toggleCuisine = (c) => {
    setCuisines((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await authService.updateProfile({
        name: name.trim(),
        college: college.trim(),
        hostel: hostel.trim(),
        preferences: {
          foodPreference,
          jainPreference,
          cuisines,
          allergies: allergiesText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          dietaryRestrictions: restrictionsText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      });
      updateUser(res.user);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-xl font-extrabold text-white shadow-sm">
          {user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal">Profile & Food Preferences</h1>
          <p className="text-sm text-charcoal-muted">{user?.email}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="card mt-7 space-y-5 p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-text">Full Name</label>
            <input
              type="text"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label-text">College</label>
            <input
              type="text"
              className="input-field"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <label className="label-text">Hostel / Campus</label>
          <input
            type="text"
            className="input-field"
            value={hostel}
            onChange={(e) => setHostel(e.target.value)}
            placeholder="Optional hostel block or campus area"
          />
        </div>

        <div className="border-t border-gray-100 pt-5">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-charcoal">
            <UserCheck className="h-4 w-4 text-brand" /> Default Dining Preferences
          </h2>
          <p className="mt-0.5 text-xs text-charcoal-muted">
            Auto-filled when you create or join future treats.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Food Preference</label>
              <select
                className="input-field"
                value={foodPreference}
                onChange={(e) => setFoodPreference(e.target.value)}
              >
                <option value="any">No Preference</option>
                <option value="veg">Vegetarian</option>
                <option value="non-veg">Non-Vegetarian</option>
                <option value="eggetarian">Eggetarian</option>
                <option value="vegan">Vegan</option>
              </select>
            </div>
            <div className="flex items-end pb-1">
              <label className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-surface/60 px-4 py-2.5 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={jainPreference}
                  onChange={(e) => setJainPreference(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-brand focus:ring-brand"
                />
                <span>Jain-friendly</span>
              </label>
            </div>
          </div>

          <div className="mt-4">
            <span className="label-text">Favorite Cuisines</span>
            <div className="flex flex-wrap gap-2">
              {CUISINES.map((c) => {
                const active = cuisines.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCuisine(c)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-brand bg-brand text-white'
                        : 'border-gray-200 bg-white text-charcoal-light hover:border-brand'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Allergies (comma separated)</label>
              <input
                type="text"
                className="input-field"
                value={allergiesText}
                onChange={(e) => setAllergiesText(e.target.value)}
                placeholder="e.g. peanuts, shellfish"
              />
            </div>
            <div>
              <label className="label-text">Dietary Restrictions</label>
              <input
                type="text"
                className="input-field"
                value={restrictionsText}
                onChange={(e) => setRestrictionsText(e.target.value)}
                placeholder="e.g. gluten-free, mild spice"
              />
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full py-3">
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
