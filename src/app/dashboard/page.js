'use client';

import { useExamType } from '@/hooks/useExamType';
import { StatCard, ScoreRing, StatusPill, ProgressBar } from '@/components/ui';

const mockSections = {
  solicitor: [
    { id: 'business-law', name: 'Business Law', score: 74, target: 80, done: 112 },
    { id: 'real-estate', name: 'Real Estate', score: 81, target: 80, done: 156 },
    { id: 'estates', name: 'Estates', score: 66, target: 80, done: 88 },
    { id: 'professional-responsibility', name: 'Prof. Responsibility', score: 88, target: 80, done: 95 },
  ],
  barrister: [
    { id: 'civil-litigation', name: 'Civil Litigation', score: 68, target: 80, done: 88 },
    { id: 'criminal-law', name: 'Criminal Law', score: 77, target: 80, done: 95 },
    { id: 'family-law', name: 'Family Law', score: 72, target: 80, done: 102 },
    { id: 'public-law', name: 'Public Law', score: 70, target: 80, done: 64 },
    { id: 'professional-responsibility', name: 'Prof. Responsibility', score: 85, target: 80, done: 78 },
  ],
};

const mockRecent = [
  { section: 'Business Law', type: 'Drill', score: 76, questions: 25, time: '2h ago' },
  { section: 'Full Solicitor', type: 'Practice Exam', score: 71, questions: 120, time: 'Yesterday' },
  { section: 'Real Estate', type: 'Drill', score: 88, questions: 15, time: '2 days ago' },
];

export default function DashboardPage() {
  const { examType } = useExamType();
  const sections = mockSections[examType] || mockSections.solicitor;
  const totalDone = sections.reduce((a, s) => a + s.done, 0);
  const avg = Math.round(sections.reduce((a, s) => a + s.score, 0) / sections.length);
  const onTrack = sections.filter(s => s.score >= s.target).length;
  const weakest = [...sections].sort((a, b) => a.score - b.score)[0];

  return (
    <div>
      {/* Header */}
      <div className="mb-9">
        <p className="stat-label mb-2">Dashboard</p>
        <h1 className="font-serif text-[32px] font-semibold tracking-tight text-bark-900">
          Your Preparation
        </h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Overall Score" value={`${avg}%`} sub="Target: 80%" />
        <StatCard label="Questions Done" value={totalDone.toString()} sub="~2,400 available" />
        <StatCard label="Sections Ready" value={`${onTrack} of ${sections.length}`} sub={`${sections.length - onTrack} need work`} />
        <StatCard label="Days to Exam" value="47" sub="May 24, 2026" />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-9">
        <button className="btn-primary">Continue Practice →</button>
        <button className="btn-secondary">Start Targeted Drill</button>
      </div>

      {/* Section Breakdown Table */}
      <div className="card overflow-hidden mb-6">
        <div className="px-7 py-5 border-b border-bark-100 flex justify-between items-baseline">
          <h2 className="font-serif text-lg font-semibold">Section Breakdown</h2>
          <span className="text-[11px] text-bark-400 font-medium tracking-wide">WEAKEST FIRST</span>
        </div>

        {[...sections].sort((a, b) => a.score - b.score).map((s, i) => (
          <div
            key={s.id}
            className="grid items-center px-7 py-4 border-b border-bark-50 last:border-b-0 cursor-pointer hover:bg-bark-50/50 transition-colors"
            style={{ gridTemplateColumns: '180px 56px 1fr 90px 70px' }}
          >
            <span className="text-sm font-medium text-bark-900">{s.name}</span>
            <ScoreRing score={s.score} size={44} stroke={4} />
            <div className="px-5">
              <ProgressBar score={s.score} target={s.target} />
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-bark-300">{s.done} questions</span>
                <span className="text-[10px] text-bark-300">Target: {s.target}%</span>
              </div>
            </div>
            <StatusPill score={s.score} target={s.target} />
            <div className="text-right">
              <span className="text-[11px] text-bark-400 font-medium cursor-pointer border-b border-dashed border-bark-200 hover:text-brand-400 transition-colors">
                Drill →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Focus Recommendation */}
      <div className="bg-bark-900 rounded-card px-7 py-6 flex justify-between items-center">
        <div>
          <p className="text-[11px] text-brand-400 font-semibold tracking-[0.1em] uppercase mb-2">
            Focus Recommendation
          </p>
          <p className="text-base text-bark-50 font-medium">
            <strong>{weakest.name}</strong> is your weakest area at {weakest.score}%.
            A focused drill of 25 questions could move the needle.
          </p>
        </div>
        <button className="px-7 py-3 rounded-[10px] text-sm font-semibold cursor-pointer whitespace-nowrap bg-brand-400/10 text-brand-400 border border-brand-400/30 hover:bg-brand-400/20 transition-colors">
          Start Now →
        </button>
      </div>
    </div>
  );
}
