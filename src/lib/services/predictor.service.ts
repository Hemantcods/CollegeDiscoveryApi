export function calculateMatchStrength(
  rank: number,
  minRank: number,
  maxRank: number
) {
  const range = maxRank - minRank;

  if (range <= 0) {
    return "strong";
  }

  const position =
    (rank - minRank) / range;

  if (position <= 0.5) {
    return "strong";
  }

  if (position <= 0.8) {
    return "moderate";
  }

  return "reach";
}