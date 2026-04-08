/**
 * Ontario Bar Exam structure.
 * Solicitor and Barrister exams, each with sections containing chapters.
 * This is the single source of truth for exam structure.
 */

export const EXAM_TYPES = {
  SOLICITOR: 'solicitor',
  BARRISTER: 'barrister',
};

export const EXAM_CONFIG = {
  [EXAM_TYPES.SOLICITOR]: {
    label: 'Solicitor',
    duration: 7 * 60, // 7 hours in minutes
    totalQuestions: 120,
    sections: [
      {
        id: 'business-law',
        name: 'Business Law',
        chapters: [],  // Will be populated from bar materials
      },
      {
        id: 'real-estate',
        name: 'Real Estate',
        chapters: [],
      },
      {
        id: 'estates',
        name: 'Estates',
        chapters: [],
      },
    ],
  },
  [EXAM_TYPES.BARRISTER]: {
    label: 'Barrister',
    duration: 7 * 60,
    totalQuestions: 120,
    sections: [
      {
        id: 'civil-litigation',
        name: 'Civil Litigation',
        chapters: [],
      },
      {
        id: 'criminal-law',
        name: 'Criminal Law',
        chapters: [],
      },
      {
        id: 'family-law',
        name: 'Family Law',
        chapters: [],
      },
      {
        id: 'public-law',
        name: 'Public Law',
        chapters: [],
      },
    ],
  },
};

// Professional Responsibility is shared across both exams
export const SHARED_SECTIONS = [
  {
    id: 'professional-responsibility',
    name: 'Professional Responsibility',
    chapters: [],
  },
];

export const SCORE_THRESHOLDS = {
  ON_TRACK: 80,
  CLOSE: 70,
  BEHIND: 0,
};

export const DRILL_SIZES = [10, 15, 25, 50];

export const SESSION_MODES = {
  TIMED: 'timed',
  UNTIMED: 'untimed',
};
