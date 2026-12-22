import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';

const Register = () => {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    hostel: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (form.college.trim().length < 2) {
      setError('Please enter your college name.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        college: form.college.trim(),
        hostel: form.hostel.trim(),
      });
      toast.success('Account created! Let us plan your first treat.');
      navigate('/create-treat');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-lg flex-col justify-center px-4 py-12">
      <div className="card p-7 sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-sm">
            <UtensilsCrossed className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-charcoal">Create your account</h1>
          <p className="mt-1 text-sm text-charcoal-muted">
            Start planning stress-free treats with your college gang.
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text" htmlFor="reg-name">
                Full Name *
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Aarav Sharma"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="label-text" htmlFor="reg-email">
                Email Address *
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="aarav@college.edu"
                className="input-field"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text" htmlFor="reg-college">
                College Name *
              </label>
              <input
                id="reg-college"
                name="college"
                type="text"
                value={form.college}
                onChange={handleChange}
                placeholder="e.g. NIT Trichy"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="label-text" htmlFor="reg-hostel">
                Hostel / Campus (Optional)
              </label>
              <input
                id="reg-hostel"
                name="hostel"
                type="text"
                value={form.hostel}
                onChange={handleChange}
                placeholder="e.g. Block B Hostel"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text" htmlFor="reg-password">
                Password *
              </label>
              <input
                id="reg-password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min 6 characters"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="label-text" htmlFor="reg-confirm">
                Confirm Password *
              </label>
              <input
                id="reg-confirm"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="input-field"
                required
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
            <UserPlus className="h-4 w-4" />
            {submitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-charcoal-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-brand hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
