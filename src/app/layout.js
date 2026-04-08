import '@/styles/globals.css';
import Sidebar from '@/components/layout/Sidebar';
import { ExamProvider } from '@/hooks/useExamType';

export const metadata = {
  title: 'BarReady — Ontario Bar Exam Prep',
  description: 'Practice for the Ontario Solicitor and Barrister licensing exams.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ExamProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 p-10 max-w-[980px]">
              {children}
            </main>
          </div>
        </ExamProvider>
      </body>
    </html>
  );
}
