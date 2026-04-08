'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import { EXAM_TYPES } from '@/lib/constants';

const ExamContext = createContext(null);

export function ExamProvider({ children }) {
  const [examType, setExamType] = useState(EXAM_TYPES.SOLICITOR);

  const toggle = useCallback(() => {
    setExamType(prev =>
      prev === EXAM_TYPES.SOLICITOR ? EXAM_TYPES.BARRISTER : EXAM_TYPES.SOLICITOR
    );
  }, []);

  return (
    <ExamContext.Provider value={{ examType, setExamType, toggle }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExamType() {
  const ctx = useContext(ExamContext);
  if (!ctx) throw new Error('useExamType must be used within ExamProvider');
  return ctx;
}
