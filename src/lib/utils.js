import { SCORE_THRESHOLDS } from './constants';

/**
 * Get status label based on score vs target
 */
export function getScoreStatus(score, target = SCORE_THRESHOLDS.ON_TRACK) {
  if (score >= target) return 'on-track';
  if (score >= target - 10) return 'close';
  return 'behind';
}

/**
 * Format seconds into HH:MM:SS or MM:SS
 */
export function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Calculate percentage, rounded
 */
export function pct(part, total) {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
}

/**
 * Shuffle array (Fisher-Yates)
 */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Generate a unique ID
 */
export function uid() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Relative time string (e.g., "2 hours ago")
 */
export function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}
