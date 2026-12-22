import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Lock, Sparkles, X } from 'lucide-react';
import { HERO_FOOD_IMAGE } from '../utils/images';
import SafeImage from './SafeImage';

const Hero = () => {
  const navigate = useNavigate();
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [inviteInput, setInviteInput] = useState('');
  const [joinError, setJoinError] = useState('');

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    const raw = inviteInput.trim();
    if (!raw) {
      setJoinError('Please paste an invite code or full invitation URL.');
      return;
    }
    const match = raw.match(/\/join\/([^/?#]+)/i);
    const code = match ? match[1] : raw;
    setShowJoinModal(false);
    navigate(`/join/${encodeURIComponent(code.trim().toUpperCase())}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-light/70 via-white to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-8">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-xs font-bold text-brand shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            One link. Everyone&apos;s preferences. Three smart plans.
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-5xl">
            Good food. Great friends.{' '}
            <span className="text-brand">Zero budget stress.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
            Plan your next treat with everyone&apos;s preferences and a budget that works for the
            whole gang. Built for birthday treats, placement wins, and late-night hostel orders.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/create-treat" className="btn-primary px-6 py-3.5 text-base">
              Plan a Treat
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setJoinError('');
                setShowJoinModal(true);
              }}
              className="btn-secondary px-6 py-3.5 text-base"
            >
              <Users className="h-4 w-4" />
              Join a Group
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold text-charcoal-muted">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-3 py-1.5">
              <Lock className="h-3.5 w-3.5 text-success" />
              Private budgets stay hidden
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-3 py-1.5">
              <Users className="h-3.5 w-3.5 text-brand" />
              Works for 2 to 20+ friends
            </span>
          </div>
        </motion.div>

        {/* Right visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-orange-100 bg-white p-2 shadow-card-hover">
            <SafeImage
              src={HERO_FOOD_IMAGE}
              alt="Friends enjoying an Indian group feast"
              className="h-72 w-full rounded-2xl object-cover sm:h-96"
            />
            {/* Example pill */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-2 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                  Live Example
                </p>
                <p className="text-sm font-extrabold text-charcoal sm:text-base">
                  6 friends. ₹2,000 budget. One perfect treat.
                </p>
              </div>
              <span className="badge self-start bg-success-light text-success sm:self-center">
                3 Smart Plans
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Join Group Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-charcoal">Join a Treat Group</h3>
              <button
                type="button"
                onClick={() => setShowJoinModal(false)}
                className="rounded-lg p-1 text-charcoal-muted hover:bg-surface"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-sm text-charcoal-muted">
              Paste the invitation code or link your friend shared with you.
            </p>
            <form onSubmit={handleJoinSubmit} className="mt-4 space-y-4">
              <div>
                <label className="label-text" htmlFor="invite-input">
                  Invite Code or URL
                </label>
                <input
                  id="invite-input"
                  type="text"
                  value={inviteInput}
                  onChange={(e) => {
                    setInviteInput(e.target.value);
                    setJoinError('');
                  }}
                  placeholder="e.g. TM-AB34K-9XZ2P"
                  className="input-field"
                  autoFocus
                />
                {joinError && <p className="mt-1.5 text-xs font-medium text-red-600">{joinError}</p>}
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowJoinModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Open Invite
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
