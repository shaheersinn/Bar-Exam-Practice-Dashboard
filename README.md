# BarReady — Ontario Bar Exam Prep

A practice tool for the Ontario Solicitor and Barrister licensing exams. Built with Next.js, deployed on Vercel.

## Features

- **Dashboard** — Overall progress, stats, and focus recommendations
- **Practice Exam** — Full 120-question timed/untimed exam simulation
- **Quick Drills** — Targeted section-based practice (10–50 questions)
- **Question Bank** — Browse, search, filter, and bookmark all questions
- **Review** — Missed and flagged questions with explanations
- **Analytics** — Detailed performance breakdown by section and chapter

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom theme
- **Data**: localStorage (designed for Supabase migration)
- **Deploy**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/          # Main dashboard
│   ├── practice/           # Practice exam setup + flow
│   ├── drills/             # Quick drill setup
│   ├── questions/          # Question bank browser
│   ├── review/             # Missed/flagged question review
│   ├── analytics/          # Detailed analytics
│   └── layout.js           # Root layout with sidebar
├── components/
│   ├── ui/                 # Reusable UI components
│   └── layout/             # Sidebar, header
├── data/
│   └── sampleQuestions.js  # Sample questions for development
├── hooks/
│   ├── useExamType.js      # Global exam type toggle
│   └── useTimer.js         # Countdown timer for timed mode
├── lib/
│   ├── constants.js        # Exam structure, config
│   ├── dataAccess.js       # Data layer (swap to Supabase later)
│   └── utils.js            # Helper functions
└── styles/
    └── globals.css         # Tailwind + custom theme
```

## Data Layer

All data access goes through `src/lib/dataAccess.js`. Currently backed by localStorage. When migrating to Supabase:
1. Only modify `dataAccess.js`
2. All functions are already async
3. Same API shape — nothing else changes

## Adding Questions

Questions follow this schema:

```js
{
  id: string,
  examType: 'solicitor' | 'barrister',
  sectionId: string,
  chapterId: string,
  question: string,
  options: { a: string, b: string, c: string, d: string },
  correctAnswer: 'a' | 'b' | 'c' | 'd',
  explanation: string,
  reference: string,
  difficulty: 'easy' | 'medium' | 'hard',
}
```

## Deploy

Push to GitHub, connect repo to Vercel. Zero config needed.

## License

Private — personal use only.
