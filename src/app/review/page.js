'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';

// Mock missed questions - will come from session data
const mockMissed = [
  {
    id: 'q_sol_bl_002',
    question: 'Which of the following is NOT a requirement for a valid shareholder agreement under Ontario law?',
    yourAnswer: 'a',
    correctAnswer: 'c',
    options: {
      a: 'It must be in writing',
      b: 'It must be signed by all shareholders',
      c: 'It must be filed with the government',
      d: 'It must restrict the powers of the directors',
    },
    explanation: 'A unanimous shareholder agreement does not need to be filed with the government.',
    section: 'Business Law',
    session: 'Drill — 2h ago',
  },
  {
    id: 'q_bar_cl_001',
    question: 'Under the Rules of Civil Procedure, what is the general limitation period for commencing most civil actions in Ontario?',
    yourAnswer: 'c',
    correctAnswer: 'b',
    options: {
      a: 'One year',
      b: 'Two years',
      c: 'Three years',
      d: 'Six years',
    },
    explanation: 'Under the Limitations Act, 2002, the basic limitation period is two years from discovery.',
    section: 'Civil Litigation',
    session: 'Practice Exam — Yesterday',
  },
];

export default function ReviewPage() {
  const [filter, setFilter] = useState('missed');
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div>
      <div className="mb-9">
        <p className="stat-label mb-2">Review</p>
        <h1 className="font-serif text-[32px] font-semibold tracking-tight text-bark-900">
          Learn From Mistakes
        </h1>
        <p className="text-sm text-bark-400 mt-2">
          Every wrong answer is a learning opportunity. Don't skip this.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8">
        {[
          { id: 'missed', label: 'Missed Questions', count: mockMissed.length },
          { id: 'flagged', label: 'Flagged for Review', count: 0 },
          { id: 'weak', label: 'Weak Areas', count: 3 },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all border ${
              filter === tab.id
                ? 'bg-brand-400/10 text-brand-400 border-brand-400/30 font-semibold'
                : 'bg-white text-bark-500 border-bark-100 hover:border-bark-200'
            }`}
          >
            {tab.label}
            <span className="ml-2 text-xs opacity-70">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Missed Questions List */}
      {filter === 'missed' && (
        <div className="space-y-3">
          {mockMissed.length === 0 ? (
            <div className="card p-10 text-center">
              <CheckCircle2 size={32} className="text-success mx-auto mb-3" />
              <p className="text-sm text-bark-400">No missed questions. Keep it up.</p>
            </div>
          ) : (
            mockMissed.map(q => (
              <div
                key={q.id}
                className="card overflow-hidden cursor-pointer hover:border-bark-200 transition-colors"
                onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
              >
                <div className="px-6 py-4">
                  <div className="flex items-start gap-3">
                    <XCircle size={18} className="text-danger shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-bark-900 leading-relaxed">{q.question}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-bark-400 bg-bark-50 px-2 py-0.5 rounded">
                          {q.section}
                        </span>
                        <span className="text-[10px] text-bark-300">{q.session}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {expandedId === q.id && (
                  <div className="px-6 pb-5 pt-2 border-t border-bark-50">
                    <div className="space-y-2 mb-4">
                      {Object.entries(q.options).map(([key, text]) => {
                        const isCorrect = key === q.correctAnswer;
                        const isYours = key === q.yourAnswer;
                        let style = 'bg-bark-50 border-bark-100 text-bark-700';
                        if (isCorrect) style = 'bg-success-light border-success/30 text-success-dark font-medium';
                        if (isYours && !isCorrect) style = 'bg-danger-light border-danger/30 text-danger-dark';

                        return (
                          <div key={key} className={`px-4 py-2.5 rounded-lg text-sm border flex items-center gap-2 ${style}`}>
                            <span className="font-semibold uppercase">{key}.</span>
                            <span className="flex-1">{text}</span>
                            {isYours && !isCorrect && <span className="text-[10px] font-semibold uppercase">Your answer</span>}
                            {isCorrect && <span className="text-[10px] font-semibold uppercase">Correct</span>}
                          </div>
                        );
                      })}
                    </div>
                    <div className="bg-bark-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertCircle size={14} className="text-brand-400" />
                        <p className="text-xs font-semibold text-bark-400 uppercase tracking-wide">Why you got it wrong</p>
                      </div>
                      <p className="text-sm text-bark-700 leading-relaxed">{q.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {filter === 'flagged' && (
        <div className="card p-10 text-center">
          <p className="text-sm text-bark-400">No flagged questions yet. Flag questions during drills or exams.</p>
        </div>
      )}

      {filter === 'weak' && (
        <div className="card p-10 text-center">
          <p className="text-sm text-bark-400">Weak area analysis will appear after you complete more drills.</p>
        </div>
      )}
    </div>
  );
}
