'use client';

import { useState } from 'react';
import { useExamType } from '@/hooks/useExamType';
import { ScoreRing, StatusPill, ProgressBar } from '@/components/ui';

const mockAnalytics = {
  solicitor: {
    overall: 78,
    timed: 74,
    untimed: 81,
    totalQuestions: 451,
    sections: [
      { name: 'Business Law', score: 74, recent: 72, chapters: 18, questionsAttempted: 112, trend: -2 },
      { name: 'Real Estate', score: 81, recent: 85, chapters: 22, questionsAttempted: 156, trend: 4 },
      { name: 'Estates', score: 66, recent: 70, chapters: 11, questionsAttempted: 88, trend: 4 },
      { name: 'Prof. Responsibility', score: 88, recent: 90, chapters: 10, questionsAttempted: 95, trend: 2 },
    ],
  },
  barrister: {
    overall: 72,
    timed: 68,
    untimed: 75,
    totalQuestions: 329,
    sections: [
      { name: 'Civil Litigation', score: 68, recent: 70, chapters: 15, questionsAttempted: 88, trend: 2 },
      { name: 'Criminal Law', score: 77, recent: 80, chapters: 12, questionsAttempted: 95, trend: 3 },
      { name: 'Family Law', score: 72, recent: 69, chapters: 14, questionsAttempted: 82, trend: -3 },
      { name: 'Public Law', score: 70, recent: 74, chapters: 10, questionsAttempted: 64, trend: 4 },
    ],
  },
};

export default function AnalyticsPage() {
  const { examType } = useExamType();
  const [view, setView] = useState('recent');
  const data = mockAnalytics[examType] || mockAnalytics.solicitor;

  return (
    <div>
      <div className="mb-9">
        <p className="stat-label mb-2">Analytics</p>
        <h1 className="font-serif text-[32px] font-semibold tracking-tight text-bark-900">
          Detailed Performance
        </h1>
      </div>

      {/* Top-level Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card p-6 flex items-center gap-5">
          <ScoreRing score={data.overall} size={80} stroke={7} />
          <div>
            <p className="stat-label">Overall</p>
            <p className="text-sm text-bark-700">Based on {data.totalQuestions} questions</p>
          </div>
        </div>
        <div className="card p-6">
          <p className="stat-label">Timed Score</p>
          <p className="stat-value">{data.timed}%</p>
          <p className="text-xs text-bark-300 mt-1">Under exam conditions</p>
        </div>
        <div className="card p-6">
          <p className="stat-label">Untimed Score</p>
          <p className="stat-value">{data.untimed}%</p>
          <p className="text-xs text-bark-300 mt-1">Study mode</p>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-serif text-lg font-semibold">Section Accuracy</h2>
        <div className="flex gap-1 bg-bark-100 rounded-lg p-0.5">
          {['recent', 'all-time'].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all capitalize ${
                view === v
                  ? 'bg-white text-bark-900 shadow-sm font-semibold'
                  : 'text-bark-400 bg-transparent'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Section Detail Table */}
      <div className="card overflow-hidden">
        {/* Header */}
        <div
          className="px-7 py-3 border-b border-bark-100 text-[10px] font-semibold text-bark-400 tracking-wide uppercase"
          style={{ display: 'grid', gridTemplateColumns: '180px 60px 1fr 70px 60px 80px' }}
        >
          <span>Section</span>
          <span className="text-center">Score</span>
          <span>Progress</span>
          <span className="text-center">Trend</span>
          <span className="text-center">Data</span>
          <span className="text-center">Status</span>
        </div>

        {/* Rows */}
        {[...data.sections].sort((a, b) => a.score - b.score).map((s, i) => (
          <div
            key={s.name}
            className="px-7 py-4 border-b border-bark-50 last:border-b-0 hover:bg-bark-50/50 transition-colors cursor-pointer"
            style={{ display: 'grid', gridTemplateColumns: '180px 60px 1fr 70px 60px 80px', alignItems: 'center' }}
          >
            <span className="text-sm font-medium text-bark-900">{s.name}</span>
            <div className="flex justify-center">
              <ScoreRing score={view === 'recent' ? s.recent : s.score} size={42} stroke={4} />
            </div>
            <div className="px-4">
              <ProgressBar score={view === 'recent' ? s.recent : s.score} target={80} />
              <p className="text-[10px] text-bark-300 mt-1">{s.chapters} chapters</p>
            </div>
            <div className="text-center">
              <span className={`text-xs font-semibold ${s.trend > 0 ? 'text-success' : s.trend < 0 ? 'text-danger' : 'text-bark-300'}`}>
                {s.trend > 0 ? '+' : ''}{s.trend}%
              </span>
            </div>
            <div className="text-center">
              <span className="text-xs text-bark-400">{s.questionsAttempted}q</span>
            </div>
            <div className="flex justify-center">
              <StatusPill score={view === 'recent' ? s.recent : s.score} target={80} />
            </div>
          </div>
        ))}
      </div>

      {/* Focus Recommendations */}
      <div className="mt-6 bg-bark-900 rounded-card p-6">
        <p className="text-[11px] text-brand-400 font-semibold tracking-[0.1em] uppercase mb-4">
          Focus Recommendations
        </p>
        <div className="space-y-3">
          {data.sections
            .filter(s => s.score < 80)
            .sort((a, b) => a.score - b.score)
            .slice(0, 3)
            .map((s, i) => (
              <div key={s.name} className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full bg-brand-400/20 text-brand-400 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-sm text-bark-50 flex-1">{s.name}</span>
                <span className="text-sm font-semibold text-brand-300">{s.score}%</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
