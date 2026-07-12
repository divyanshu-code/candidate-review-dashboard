'use client';

import { motion } from 'framer-motion';
import SummaryPanel from '@/components/dashboard/SummaryPanel';
import CandidateListPanel from '@/components/candidates/CandidateListPanel';
import CandidateDetailPanel from '@/components/candidates/CandidateDetailPanel';
import ComparisonMode from '@/components/comparison/ComparisonMode';

const pageVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 }
  },
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden">

      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-blue-100/50 via-indigo-50/20 to-transparent pointer-events-none mix-blend-multiply" />

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+PHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNlMmU4ZjAiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-[0.4] pointer-events-none" />

      <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-2xl border-b border-slate-200/80 shadow-[0_2px_20px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">

            <div>
              <h1 className="text-md sm:text-xl font-bold tracking-tight text-gray-900 leading-none">
                Candidate Review Dashboard
              </h1>

            </div>
          </div>

          <div className="flex items-center gap-2 text-sm sm:text-sm text-gray-600 font-medium">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="hidden sm:inline">Live Sync Active</span>
            <span className="sm:hidden">Live Sync Active</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={pageVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-10"
        >

          <motion.section variants={itemVariants} className="w-full relative z-10">
            <h2 className="sr-only">Dashboard Summary</h2>
            <SummaryPanel />
          </motion.section>

          <motion.section variants={itemVariants} className="w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Candidate Roster</h2>
            </div>
            <CandidateListPanel />
          </motion.section>
        </motion.div>
      </main>

      <CandidateDetailPanel />
      <ComparisonMode />
    </div>
  );
}
