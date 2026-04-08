'use client';

import { getScoreStatus } from '@/lib/utils';

// ─── Score Ring ─────────────────────────────────────────

export function ScoreRing({ score, size = 56, stroke = 5, className = '' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const status = getScoreStatus(score);
  const colorMap = {
    'on-track': '#3a8a6a',
    'close': '#c5913a',
    'behind': '#b85446',
  };
  const color = colorMap[status];

  return (
    <svg width={size} height={size} className={className}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#eae5de" strokeWidth={stroke} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
        className="transition-all duration-700 ease-out"
      />
      <text
        x={size/2} y={size/2 + 5} textAnchor="middle"
        className="font-serif font-bold fill-bark-900"
        style={{ fontSize: size * 0.28 }}
      >
        {score}%
      </text>
    </svg>
  );
}

// ─── Status Pill ────────────────────────────────────────

export function StatusPill({ score, target = 80 }) {
  const status = getScoreStatus(score, target);
  const styles = {
    'on-track': 'bg-success-light text-success-dark',
    'close': 'bg-warning-light text-warning-dark',
    'behind': 'bg-danger-light text-danger-dark',
  };
  const labels = {
    'on-track': 'On Track',
    'close': 'Close',
    'behind': 'Behind',
  };

  return (
    <span className={`text-[11px] font-semibold px-3 py-1 rounded-full tracking-wide ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

// ─── Stat Card ──────────────────────────────────────────

export function StatCard({ label, value, sub }) {
  return (
    <div className="card p-5">
      <p className="stat-label">{label}</p>
      <p className="stat-value mb-1">{value}</p>
      <p className="text-xs text-bark-300">{sub}</p>
    </div>
  );
}

// ─── Progress Bar ───────────────────────────────────────

export function ProgressBar({ score, target = 80, className = '' }) {
  const status = getScoreStatus(score, target);
  const gradients = {
    'on-track': 'from-success/60 to-success',
    'close': 'from-warning/60 to-warning',
    'behind': 'from-danger/60 to-danger',
  };

  return (
    <div className={`relative ${className}`}>
      <div className="h-1.5 bg-bark-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${gradients[status]} transition-all duration-700 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>
      {/* Target marker */}
      <div
        className="absolute top-[-3px] w-0.5 h-[12px] bg-bark-900/30 rounded-full"
        style={{ left: `${target}%` }}
      />
    </div>
  );
}
