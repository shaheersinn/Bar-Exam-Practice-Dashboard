'use client';

import { useState } from 'react';
import { useExamType } from '@/hooks/useExamType';
import { Clock, BookOpen, Play } from 'lucide-react';

export default function PracticePage() {
  const { examType } = useExamType();
  const [mode, setMode] = useState('timed');

  return (
    <div>
      <div className="mb-9">
        <p className="stat-label mb-2">Practice Exam</p>
        <h1 className="font-serif text-[32px] font-semibold tracking-tight text-bark-900">
          Simulate the Real Exam
        </h1>
        <p className="text-sm text-bark-400 mt-2">
          120 multiple-choice questions. Open book. {mode === 'timed' ? '7 hours.' : 'No time limit.'}
        </p>
      </div>

      {/* Mode Selection */}
      <div className="grid grid-cols-2 gap-4 mb-8 max-w-xl">
        <button
          onClick={() => setMode('timed')}
          className={`card p-6 text-left cursor-pointer transition-all border-2 ${
            mode === 'timed'
              ? 'border-brand-400 shadow-[0_0_0_1px_rgba(197,145,58,0.2)]'
              : 'border-transparent hover:border-bark-100'
          }`}
        >
          <Clock size={24} className="text-brand-400 mb-3" strokeWidth={1.5} />
          <p className="text-sm font-semibold text-bark-900 mb-1">Timed</p>
          <p className="text-xs text-bark-400">
            7-hour countdown, just like the real exam. Best for final prep.
          </p>
        </button>

        <button
          onClick={() => setMode('untimed')}
          className={`card p-6 text-left cursor-pointer transition-all border-2 ${
            mode === 'untimed'
              ? 'border-brand-400 shadow-[0_0_0_1px_rgba(197,145,58,0.2)]'
              : 'border-transparent hover:border-bark-100'
          }`}
        >
          <BookOpen size={24} className="text-brand-400 mb-3" strokeWidth={1.5} />
          <p className="text-sm font-semibold text-bark-900 mb-1">Untimed</p>
          <p className="text-xs text-bark-400">
            No clock. Take your time, look things up, learn the material.
          </p>
        </button>
      </div>

      {/* Exam Info */}
      <div className="card p-6 mb-6 max-w-xl">
        <h3 className="font-serif text-base font-semibold mb-4">
          {examType === 'solicitor' ? 'Solicitor' : 'Barrister'} Exam
        </h3>
        <div className="space-y-3">
          {[
            { label: 'Questions', value: '120 multiple choice' },
            { label: 'Format', value: 'Open book — use your materials' },
            { label: 'Time', value: mode === 'timed' ? '7 hours (420 minutes)' : 'Unlimited' },
            { label: 'Passing', value: '~62% (varies by sitting)' },
          ].map(row => (
            <div key={row.label} className="flex justify-between items-center py-1 border-b border-bark-50 last:border-b-0">
              <span className="text-sm text-bark-400">{row.label}</span>
              <span className="text-sm font-medium text-bark-900">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <button className="btn-primary flex items-center gap-2">
        <Play size={16} />
        Begin {mode === 'timed' ? 'Timed' : 'Untimed'} Exam
      </button>

      <p className="text-xs text-bark-300 mt-3">
        Questions are drawn randomly from your question bank. You need questions imported to start.
      </p>
    </div>
  );
}
