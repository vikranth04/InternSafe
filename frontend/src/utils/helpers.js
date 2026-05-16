// Format threat levels for UI coloring
export const getThreatLevelColor = (level) => {
  switch (level?.toLowerCase()) {
    case 'safe':
      return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    case 'suspicious':
      return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    case 'high risk':
    case 'scam':
      return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
    default:
      return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  }
};

// Format confidence score
export const formatScore = (score) => {
  if (score === undefined || score === null) return '0%';
  return `${Math.round(score * 100)}%`;
};
