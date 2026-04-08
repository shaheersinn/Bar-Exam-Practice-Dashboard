'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useExamType } from '@/hooks/useExamType';
import { EXAM_TYPES } from '@/lib/constants';
import {
  LayoutDashboard,
  FileText,
  Target,
  Database,
  RotateCcw,
  BarChart3,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { id: 'practice', label: 'Practice Exam', href: '/practice', icon: FileText },
  { id: 'drills', label: 'Quick Drills', href: '/drills', icon: Target },
  { id: 'questions', label: 'Question Bank', href: '/questions', icon: Database },
  { id: 'review', label: 'Review', href: '/review', icon: RotateCcw },
  { id: 'analytics', label: 'Analytics', href: '/analytics', icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { examType, setExamType } = useExamType();

  return (
    <aside className="w-[236px] bg-bark-900 min-h-screen flex flex-col shadow-[4px_0_24px_rgba(44,36,32,0.08)]">
      {/* Logo */}
      <div className="px-6 pt-7 pb-8 flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-[10px] flex items-center justify-center shadow-[0_2px_8px_rgba(197,145,58,0.3)]"
          style={{ background: 'linear-gradient(135deg, #c5913a, #a07428)' }}
        >
          <span className="text-white text-base font-bold font-serif">B</span>
        </div>
        <div>
          <p className="text-[17px] font-bold text-bark-50 tracking-tight font-serif">BarReady</p>
          <p className="text-[10px] text-bark-500 tracking-[0.1em] uppercase">Ontario</p>
        </div>
      </div>

      {/* Exam Toggle */}
      <div className="px-4 mb-6">
        <div className="bg-bark-800 rounded-[10px] p-1 flex">
          {[EXAM_TYPES.SOLICITOR, EXAM_TYPES.BARRISTER].map(t => (
            <button
              key={t}
              onClick={() => setExamType(t)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-250 border-none cursor-pointer ${
                examType === t
                  ? 'text-white shadow-[0_2px_8px_rgba(197,145,58,0.25)]'
                  : 'text-bark-500 bg-transparent'
              }`}
              style={examType === t ? { background: 'linear-gradient(135deg, #c5913a, #a07428)' } : {}}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-0.5 px-3">
        {navItems.map(item => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-sm transition-all duration-200 no-underline ${
                isActive
                  ? 'bg-white/[0.08] text-bark-50 font-semibold border-l-[3px] border-brand-400'
                  : 'text-bark-500 border-l-[3px] border-transparent hover:text-bark-300'
              }`}
            >
              <Icon size={18} strokeWidth={1.5} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="px-5 py-5 border-t border-bark-800 flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
          style={{ background: 'linear-gradient(135deg, #c5913a, #a07428)' }}
        >
          A
        </div>
        <div>
          <p className="text-sm font-semibold text-bark-50">Candidate</p>
          <p className="text-[11px] text-bark-600">12-day streak</p>
        </div>
      </div>
    </aside>
  );
}
