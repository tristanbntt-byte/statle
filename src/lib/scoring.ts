export function scoreGuess(guess: number, answer: number, scaleFloor = Math.abs(answer) * 0.01 || 1): number {
  if (!Number.isFinite(guess) || !Number.isFinite(answer)) return 0;
  const denominator = Math.max(Math.abs(answer), scaleFloor);
  const relativeError = Math.abs(guess - answer) / denominator;
  return Math.max(0, Math.min(1000, Math.round(1000 * Math.exp(-3.2 * relativeError))));
}

export function formatAnswer(value: number, decimals = 0): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(value);
}
