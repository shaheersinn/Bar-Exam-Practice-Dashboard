'use client';

import { useState } from 'react';
import { useExamType } from '@/hooks/useExamType';
import { sampleQuestions } from '@/data/sampleQuestions';
import { Search, Bookmark, Filter } from 'lucide-react';

export default function QuestionsPage() {
  const { examType } = useExamType();
  const [search, setSearch] = useState('');
  const [filterSection, setFilterSection] = useState('all');
  const [showBookmarked, setShowBookmarked] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const filtered = sampleQuestions.filter(q => {
    if (q.examType !== examType && q.sectionId !== 'professional-responsibility') return false;
    if (filterSection !== 'all' && q.sectionId !== filterSection) return false;
    if (search && !q.question.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const sections = [...new Set(sampleQuestions.filter(q => q.examType === examType).map(q => q.sectionId))];

  return (
    <div>
      <div className="mb-9">
        <p className="stat-label mb-2">Question Bank</p>
        <h1 className="font-serif text-[32px] font-semibold tracking-tight text-bark-900">
          All Questions
        </h1>
        <p className="text-sm text-bark-400 mt-2">
          {sampleQuestions.length} questions loaded. Browse, search, and bookmark.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-bark-300" />
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-bark-100 bg-white text-sm text-bark-900 placeholder:text-bark-300 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400/20"
          />
        </div>
        <select
          value={filterSection}
          onChange={e => setFilterSection(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-bark-100 bg-white text-sm text-bark-700 cursor-pointer focus:outline-none focus:border-brand-400"
        >
          <option value="all">All Sections</option>
          {sections.map(s => (
            <option key={s} value={s}>{s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>
          ))}
        </select>
        <button
          onClick={() => setShowBookmarked(!showBookmarked)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-all ${
            showBookmarked
              ? 'bg-brand-400/10 text-brand-400 border-brand-400/30'
              : 'bg-white text-bark-500 border-bark-100 hover:border-bark-200'
          }`}
        >
          <Bookmark size={14} />
          Bookmarked
        </button>
      </div>

      {/* Question List */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="card p-10 text-center">
            <p className="text-sm text-bark-400">No questions match your filters.</p>
          </div>
        )}
        {filtered.map((q, i) => (
          <div
            key={q.id}
            className="card overflow-hidden cursor-pointer hover:border-bark-200 transition-colors"
            onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
          >
            <div className="px-6 py-4 flex gap-4">
              <span className="text-xs font-mono text-bark-300 mt-0.5 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex-1">
                <p className="text-sm text-bark-900 leading-relaxed">{q.question}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-bark-400 bg-bark-50 px-2 py-0.5 rounded">
                    {q.sectionId.replace(/-/g, ' ')}
                  </span>
                  <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                    q.difficulty === 'easy' ? 'bg-success-light text-success-dark' :
                    q.difficulty === 'medium' ? 'bg-warning-light text-warning-dark' :
                    'bg-danger-light text-danger-dark'
                  }`}>
                    {q.difficulty}
                  </span>
                </div>
              </div>
              <Bookmark size={16} className="text-bark-200 hover:text-brand-400 transition-colors shrink-0 mt-0.5" />
            </div>

            {/* Expanded: show options + explanation */}
            {expandedId === q.id && (
              <div className="px-6 pb-5 pt-2 border-t border-bark-50">
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {Object.entries(q.options).map(([key, text]) => (
                    <div
                      key={key}
                      className={`px-4 py-2.5 rounded-lg text-sm border ${
                        key === q.correctAnswer
                          ? 'bg-success-light border-success/30 text-success-dark font-medium'
                          : 'bg-bark-50 border-bark-100 text-bark-700'
                      }`}
                    >
                      <span className="font-semibold uppercase mr-2">{key}.</span>
                      {text}
                    </div>
                  ))}
                </div>
                <div className="bg-bark-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-bark-400 uppercase tracking-wide mb-1">Explanation</p>
                  <p className="text-sm text-bark-700 leading-relaxed">{q.explanation}</p>
                  <p className="text-xs text-bark-300 mt-2">{q.reference}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
