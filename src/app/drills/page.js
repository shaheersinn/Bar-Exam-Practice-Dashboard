'use client';

import { useState } from 'react';
import { useExamType } from '@/hooks/useExamType';
import { EXAM_CONFIG, SHARED_SECTIONS, DRILL_SIZES } from '@/lib/constants';
import { Target } from 'lucide-react';

export default function DrillsPage() {
  const { examType } = useExamType();
  const [selectedSection, setSelectedSection] = useState(null);
  const [drillSize, setDrillSize] = useState(25);
  const [mode, setMode] = useState('untimed');

  const config = EXAM_CONFIG[examType];
  const allSections = [...(config?.sections || []), ...SHARED_SECTIONS];

  return (
    <div>
      <div className="mb-9">
        <p className="stat-label mb-2">Quick Drills</p>
        <h1 className="font-serif text-[32px] font-semibold tracking-tight text-bark-900">
          Targeted Practice
        </h1>
        <p className="text-sm text-bark-400 mt-2">
          Pick a section, set your drill size, and go.
        </p>
      </div>

      {/* Section Selection */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-bark-400 tracking-wide uppercase mb-3">Choose a Section</p>
        <div className="grid grid-cols-2 gap-3">
          {allSections.map(section => (
            <button
              key={section.id}
              onClick={() => setSelectedSection(section.id)}
              className={`card p-4 text-left cursor-pointer transition-all border-2 ${
                selectedSection === section.id
                  ? 'border-brand-400 shadow-[0_0_0_1px_rgba(197,145,58,0.2)]'
                  : 'border-transparent hover:border-bark-100'
              }`}
            >
              <p className="text-sm font-medium text-bark-900">{section.name}</p>
              <p className="text-xs text-bark-400 mt-1">
                {section.chapters.length || '—'} chapters
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Drill Size */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-bark-400 tracking-wide uppercase mb-3">Number of Questions</p>
        <div className="flex gap-2">
          {DRILL_SIZES.map(size => (
            <button
              key={size}
              onClick={() => setDrillSize(size)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all border ${
                drillSize === size
                  ? 'bg-brand-400/10 text-brand-400 border-brand-400/30 font-semibold'
                  : 'bg-white text-bark-500 border-bark-100 hover:border-bark-200'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Mode */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-bark-400 tracking-wide uppercase mb-3">Mode</p>
        <div className="flex gap-2">
          {['timed', 'untimed'].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all border capitalize ${
                mode === m
                  ? 'bg-brand-400/10 text-brand-400 border-brand-400/30 font-semibold'
                  : 'bg-white text-bark-500 border-bark-100 hover:border-bark-200'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Start */}
      <button
        disabled={!selectedSection}
        className={`btn-primary flex items-center gap-2 ${!selectedSection ? 'opacity-40 cursor-not-allowed' : ''}`}
      >
        <Target size={16} />
        Start Drill — {drillSize} Questions
      </button>
    </div>
  );
}
