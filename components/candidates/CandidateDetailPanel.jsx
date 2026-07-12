'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { closeCandidateDetail } from '@/redux/slices/uiSlice';
import { updateReviewStatus } from '@/redux/slices/candidatesSlice';
import PriorityBadge from '@/components/common/PriorityBadge';

import AssignmentEvaluationPanel from '../evaluation/AssignmentEvaluationPanel';
import VideoEvaluationPanel from '../evaluation/VideoEvaluationPanel';

// A simple progress bar component for the score grid
function ScoreBar({ label, score, colorClass = 'bg-blue-600' }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-gray-500 uppercase tracking-wider text-[10px]">{label}</span>
        <span className="text-gray-900">{score}</span>
      </div>
      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`h-full rounded-full ${colorClass}`}
        />
      </div>
    </div>
  );
}

export default function CandidateDetailPanel() {
  const dispatch = useDispatch();
  const { isDetailPanelOpen, activeCandidateId } = useSelector((state) => state.ui);
  const candidate = useSelector((state) =>
    state.candidates.candidates.find((c) => c.id === activeCandidateId)
  );

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDetailPanelOpen) {
        dispatch(closeCandidateDetail());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDetailPanelOpen, dispatch]);

  const handleClose = () => {
    dispatch(closeCandidateDetail());
  };

  const handleStatusChange = (e) => {
    if (candidate) {
      dispatch(updateReviewStatus({ id: candidate.id, status: e.target.value }));
    }
  };

  return (
    <AnimatePresence>
      {isDetailPanelOpen && candidate && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Slide-in Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header / Sticky Top */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between bg-white z-10 shrink-0">
              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-lg font-semibold text-gray-700 shrink-0">
                  {candidate.avatarInitials}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 leading-tight">{candidate.name}</h2>
                  <p className="text-sm text-gray-500">{candidate.college}</p>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mt-2">
                    <div>
                      <PriorityBadge level={candidate.priorityLevel} label={candidate.priorityLabel} />
                    </div>
                    <span className="text-xs font-medium text-gray-500">
                      Overall Score: <strong className="text-gray-900">{candidate.priorityScore}</strong>
                    </span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                aria-label="Close panel"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 bg-gray-50/50">
              
              {/* Top Controls: Status Dropdown */}
              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-sm font-medium text-gray-700">Review Status</span>
                <select
                  value={candidate.reviewStatus}
                  onChange={handleStatusChange}
                  className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Reviewed">Reviewed</option>
                </select>
              </div>

              {/* Score Grid */}
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Candidate Metrics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  <ScoreBar label="Assignment Score" score={candidate.assignmentScore} colorClass="bg-blue-500" />
                  <ScoreBar label="Video Score" score={candidate.videoScore} colorClass="bg-purple-500" />
                  <ScoreBar label="ATS Score" score={candidate.atsScore} colorClass="bg-emerald-500" />
                  <ScoreBar label="GitHub Score" score={candidate.githubScore} colorClass="bg-indigo-500" />
                  <ScoreBar label="Communication Score" score={candidate.communicationScore} colorClass="bg-amber-500" />
                </div>
              </div>

              {/* Live Evaluation Panels */}
              <AssignmentEvaluationPanel candidateId={candidate.id} />
              <VideoEvaluationPanel candidateId={candidate.id} />

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
