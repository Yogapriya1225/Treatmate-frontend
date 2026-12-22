/**
 * Client-side helper purely for estimating per-person budget during form preview.
 * Authoritative private budget calculation ALWAYS runs server-side.
 */
export const estimatePerPerson = (totalBudget, participantCount) => {
  const budget = Number(totalBudget) || 0;
  const count = Math.max(Number(participantCount) || 1, 1);
  return Math.floor(budget / count);
};
