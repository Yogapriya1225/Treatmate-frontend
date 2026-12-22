import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Minus,
  ShoppingBag,
  Calendar,
  MapPin,
  Users,
  XCircle,
} from 'lucide-react';
import { groupService } from '../services/groupService';
import { bookingService } from '../services/bookingService';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

const Checkout = () => {
  const { groupId } = useParams();
  const toast = useToast();

  const [groupData, setGroupData] = useState(null);
  const [booking, setBooking] = useState(null);
  const [items, setItems] = useState([]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [gRes, bRes] = await Promise.all([
        groupService.getGroupById(groupId),
        bookingService.getBooking(groupId),
      ]);
      setGroupData(gRes);
      const activeBooking = bRes.latestBooking;
      setBooking(activeBooking || null);

      const plan = gRes.group?.selectedPlan;
      if (plan?.foodItems) {
        setItems(
          plan.foodItems.map((item) => ({
            name: item.name,
            price: Number(item.price) || 0,
            quantity: Number(item.quantity) || 1,
            foodType: item.foodType || 'veg',
          }))
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [groupId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const adjustQty = (idx, delta) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  if (loading) return <LoadingSkeleton variant="page" count={2} />;
  if (error || !groupData) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <ErrorMessage title="Checkout Unavailable" message={error} onRetry={loadData} />
      </div>
    );
  }

  const { group, isHost } = groupData;
  const plan = group.selectedPlan;

  if (!plan) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14 text-center">
        <div className="card p-8">
          <ShoppingBag className="mx-auto h-10 w-10 text-brand" />
          <h1 className="mt-4 text-xl font-extrabold text-charcoal">No Plan Finalized Yet</h1>
          <p className="mt-2 text-sm text-charcoal-muted">
            Select one of the three recommended plans before opening demo checkout.
          </p>
          <Link to={`/group/${groupId}/recommendations`} className="btn-primary mt-5">
            View Recommendations
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge =
    plan.planType === 'Dine Out' ? 0 : Math.max(0, Number(plan.deliveryOrTravelCost) || 0);
  const packagingCharge =
    plan.planType === 'Hostel Order' ? Math.max(0, Number(plan.packagingCost) || 0) : 0;
  const finalTotal = subtotal + deliveryCharge + packagingCharge;

  const handleConfirmDemo = async () => {
    setSubmitting(true);
    try {
      const res = await bookingService.createBooking(groupId, {
        recommendationId: plan._id,
        items,
        notes: notes.trim(),
      });
      setBooking(res.booking);
      toast.success('Demo booking confirmed — no real order was placed.');
      await loadData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelDemo = async () => {
    if (!booking?._id) return;
    setSubmitting(true);
    try {
      await bookingService.cancelBooking(groupId, booking._id);
      toast.info('Demo booking cancelled.');
      await loadData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const isConfirmed = booking?.status === 'confirmed-demo';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to={`/group/${groupId}/recommendations`}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal-muted hover:text-brand"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Recommendations
      </Link>

      <h1 className="mt-2 text-2xl font-extrabold text-charcoal sm:text-3xl">
        Demo {plan.planType === 'Dine Out' ? 'Reservation' : 'Order'} Summary
      </h1>

      {/* Mandatory Demo Banner */}
      <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <p className="font-extrabold">Demo booking — no real reservation has been made.</p>
          <p className="mt-0.5 text-xs text-amber-900">
            This checkout simulates a group food order or table booking for hackathon demonstration.
            No payment is collected and no real Swiggy order is placed.
          </p>
        </div>
      </div>

      {/* Confirmed Banner */}
      {isConfirmed && (
        <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-success" />
              <div>
                <p className="text-base font-extrabold text-charcoal">
                  Demo Booking Confirmed ({booking.referenceCode})
                </p>
                <p className="text-xs text-charcoal-muted">
                  Provider: Demo Local Adapter • Total Estimate:{' '}
                  <span className="font-bold">{formatCurrency(booking.estimatedTotal)}</span>
                </p>
              </div>
            </div>
            {isHost && (
              <button
                type="button"
                onClick={handleCancelDemo}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
              >
                <XCircle className="h-4 w-4" /> Cancel Demo Booking
              </button>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Plan details + Items */}
        <div className="space-y-5 lg:col-span-7">
          <div className="card p-5">
            <span className="badge bg-brand-light text-brand">{plan.planType}</span>
            <h2 className="mt-2 text-xl font-extrabold text-charcoal">{plan.title}</h2>
            <p className="text-sm font-semibold text-charcoal-muted">{plan.restaurantName}</p>

            <div className="mt-4 grid gap-2 text-xs text-charcoal-light sm:grid-cols-3">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-brand" /> {group.date} • {group.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-brand" /> {group.participantCount} people
              </span>
              <span className="inline-flex items-center gap-1.5 truncate">
                <MapPin className="h-4 w-4 shrink-0 text-brand" /> {group.location}
              </span>
            </div>

            {plan.planType === 'Mix' && plan.mixBreakdown && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-blue-50/70 p-3 text-xs">
                  <p className="font-bold text-blue-800">{plan.mixBreakdown.dineOutPart?.label}</p>
                  <p className="text-blue-700">{plan.mixBreakdown.dineOutPart?.restaurantName}</p>
                </div>
                <div className="rounded-xl bg-purple-50/70 p-3 text-xs">
                  <p className="font-bold text-purple-800">{plan.mixBreakdown.deliveryPart?.label}</p>
                  <p className="text-purple-700">{plan.mixBreakdown.deliveryPart?.vendorName}</p>
                </div>
              </div>
            )}
          </div>

          <div className="card p-5">
            <h3 className="text-base font-extrabold text-charcoal">
              {plan.planType === 'Dine Out' ? 'Estimated Menu Breakdown' : 'Order Cart (Sample Prices)'}
            </h3>
            <div className="mt-4 divide-y divide-gray-100">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-charcoal">{item.name}</p>
                    <p className="text-xs text-charcoal-muted">
                      {formatCurrency(item.price)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {!isConfirmed && isHost && (
                      <div className="flex items-center rounded-lg border border-gray-200 bg-surface">
                        <button
                          type="button"
                          onClick={() => adjustQty(idx, -1)}
                          className="p-1.5 text-charcoal hover:text-brand"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => adjustQty(idx, 1)}
                          className="p-1.5 text-charcoal hover:text-brand"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                    {(isConfirmed || !isHost) && (
                      <span className="text-xs font-semibold text-charcoal-muted">
                        × {item.quantity}
                      </span>
                    )}
                    <span className="w-16 text-right text-sm font-extrabold text-charcoal">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Bill Summary */}
        <div className="lg:col-span-5">
          <div className="card sticky top-24 p-5">
            <h3 className="text-base font-extrabold text-charcoal">Estimated Bill Summary</h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-charcoal-muted">
                <span>Item Subtotal</span>
                <span className="font-semibold text-charcoal">{formatCurrency(subtotal)}</span>
              </div>
              {deliveryCharge > 0 && (
                <div className="flex justify-between text-charcoal-muted">
                  <span>Estimated Delivery</span>
                  <span className="font-semibold text-charcoal">
                    {formatCurrency(deliveryCharge)}
                  </span>
                </div>
              )}
              {packagingCharge > 0 && (
                <div className="flex justify-between text-charcoal-muted">
                  <span>Estimated Packaging</span>
                  <span className="font-semibold text-charcoal">
                    {formatCurrency(packagingCharge)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-extrabold text-charcoal">
                <span>Final Estimate</span>
                <span className="text-brand">{formatCurrency(finalTotal)}</span>
              </div>
              <p className="text-right text-xs text-charcoal-subtle">
                ~{formatCurrency(finalTotal / Math.max(group.participantCount, 1))} per person
              </p>
            </div>

            {!isConfirmed && isHost && (
              <div className="mt-5 space-y-4">
                <div>
                  <label className="label-text" htmlFor="booking-notes">
                    Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Call at hostel gate, eggless cake message..."
                    className="input-field resize-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleConfirmDemo}
                  disabled={submitting}
                  className="btn-primary w-full py-3.5"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {submitting
                    ? 'Confirming Demo...'
                    : `Confirm Demo ${plan.planType === 'Dine Out' ? 'Booking' : 'Order'}`}
                </button>
              </div>
            )}

            {!isHost && !isConfirmed && (
              <p className="mt-4 rounded-xl bg-surface p-3 text-xs text-charcoal-muted">
                Only the host ({group.host?.name}) can confirm the demo booking for this group.
              </p>
            )}

            <Link to={`/group/${groupId}`} className="btn-secondary mt-3 w-full">
              Back to Group Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
