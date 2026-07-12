'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import PriorityBadge from '@/components/common/PriorityBadge';
import { toggleCompareSelection, clearComparison } from '@/redux/slices/comparisonSlice';

export default function ComparisonMode() {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);

  const selectedIds = useSelector(state => state.comparison.selectedCandidateIds);
  const candidates = useSelector(state =>
    state.candidates.candidates.filter(c => selectedIds.includes(c.id))
  );

  // Auto-close if all candidates are removed
  useEffect(() => {
    if (selectedIds.length === 0 && isOpen) {
      setIsOpen(false);
    }
  }, [selectedIds.length, isOpen]);

  if (selectedIds.length === 0) {
    return null;
  }

  const handleRemove = (id) => {
    dispatch(toggleCompareSelection(id));
  };

  const handleClearAll = () => {
    dispatch(clearComparison());
    setIsOpen(false);
  };

  // Find max scores for highlighting the "winner" of each category
  const maxScores = {
    assignmentScore: Math.max(...candidates.map(c => c.assignmentScore)),
    videoScore: Math.max(...candidates.map(c => c.videoScore)),
    atsScore: Math.max(...candidates.map(c => c.atsScore)),
  };

  const hasMultiple = candidates.length > 1;

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && selectedIds.length > 0 && (
          <motion.button
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-8 right-8 z-40 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-3 transition-colors hover:shadow-[0_8px_30px_rgb(37,99,235,0.3)] border border-blue-500"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Compare ({selectedIds.length})
          </motion.button>
        )}
      </AnimatePresence>

      {/* Comparison Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-start sm:items-center justify-between p-4 sm:p-6 border-b border-gray-100 bg-white gap-2">
                <div className="flex-1">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">Candidate Comparison</h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">Comparing {candidates.length} selected candidate{candidates.length > 1 ? 's' : ''}</p>
                </div>
                <div className="flex items-center gap-2 sm:gap-6 shrink-0">
                  <button
                    onClick={handleClearAll}
                    className="whitespace-nowrap text-xs sm:text-sm font-semibold text-red-600 hover:text-red-700 transition-colors px-2 py-1.5 sm:px-3 sm:py-1.5 rounded-lg hover:bg-red-50"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 sm:p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-500 transition-colors border border-gray-200 shrink-0"
                    aria-label="Close comparison"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Grid Content */}
              <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {candidates.map(candidate => (
                    <div key={candidate.id} className="flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      {/* Card Header */}
                      <div className="p-6 bg-gradient-to-b from-gray-50 to-white border-b border-gray-100 flex flex-col items-center text-center gap-3 relative">
                        <button
                          onClick={() => handleRemove(candidate.id)}
                          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors p-1"
                          title="Remove from comparison"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>

                        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold border-4 border-white shadow-sm">
                          {candidate.avatarInitials}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 text-lg truncate px-4">{candidate.name}</h3>
                          <p className="text-xs text-gray-500 mt-1 truncate px-4">{candidate.college}</p>
                        </div>
                        <div className="mt-2">
                          <PriorityBadge level={candidate.priorityLevel} label={candidate.priorityLabel} />
                        </div>
                      </div>

                      {/* Card Metrics */}
                      <div className="flex flex-col divide-y divide-gray-100">
                        <MetricRow
                          label="Assignment Score"
                          value={candidate.assignmentScore}
                          isHighest={hasMultiple && candidate.assignmentScore === maxScores.assignmentScore}
                        />
                        <MetricRow
                          label="Video Score"
                          value={candidate.videoScore}
                          isHighest={hasMultiple && candidate.videoScore === maxScores.videoScore}
                        />
                        <MetricRow
                          label="ATS Score"
                          value={candidate.atsScore}
                          isHighest={hasMultiple && candidate.atsScore === maxScores.atsScore}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function MetricRow({ label, value, isHighest }) {
  return (
    <div className={`flex justify-between items-center px-6 py-4 transition-colors duration-300 ${isHighest ? 'bg-green-50/70' : 'bg-white'}`}>
      <span className={`text-xs font-semibold uppercase tracking-wider ${isHighest ? 'text-green-700' : 'text-gray-500'}`}>
        {label}
      </span>
      <div className="flex items-center gap-2">
        <span className={`text-lg font-bold ${isHighest ? 'text-green-700' : 'text-gray-900'}`}>{value}</span>
        {isHighest && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-green-500 bg-green-100 rounded-full p-0.5"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </motion.span>
        )}
      </div>
    </div>
  );
}
