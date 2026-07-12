'use client';

import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import CandidateCard from './CandidateCard';
import {
  setSearchTerm,
  setAssignmentScoreRange,
  setVideoScoreRange,
  setAtsScoreRange,
  setReviewStatusFilter,
  setSortBy
} from '@/redux/slices/filtersSlice';

export default function CandidateListPanel() {
  const dispatch = useDispatch();
  const candidates = useSelector((state) => state.candidates.candidates);
  const filters = useSelector((state) => state.filters);
  const selectedCount = useSelector((state) => state.comparison.selectedCandidateIds.length);

  const [localSearch, setLocalSearch] = useState(filters.searchTerm);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (filters.searchTerm !== localSearch) {
        dispatch(setSearchTerm(localSearch));
      }
    }, 300);
    return () => clearTimeout(handler);
  }, [localSearch, dispatch, filters.searchTerm]);

  // Derived filtered & sorted list
  const filteredAndSorted = useMemo(() => {
    let result = [...candidates];

    // Search
    if (filters.searchTerm) {
      const lowerQuery = filters.searchTerm.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(lowerQuery));
    }

    // Status Filter
    if (filters.reviewStatusFilter !== 'All') {
      result = result.filter(c => c.reviewStatus === filters.reviewStatusFilter);
    }

    // Range Filters
    result = result.filter(c =>
      c.assignmentScore >= filters.assignmentScoreRange[0] &&
      c.videoScore >= filters.videoScoreRange[0] &&
      c.atsScore >= filters.atsScoreRange[0]
    );

    // Sort
    result.sort((a, b) => {
      if (filters.sortBy === 'priority') {
        // P0 comes before P1
        if (a.priorityLevel !== b.priorityLevel) {
          return a.priorityLevel.localeCompare(b.priorityLevel);
        }
        return b.priorityScore - a.priorityScore;
      } else if (filters.sortBy === 'assignmentScore') {
        return b.assignmentScore - a.assignmentScore;
      }
      return 0;
    });

    return result;
  }, [candidates, filters]);

  // Handlers for inputs
  const handleMinScoreChange = (type, value) => {
    const min = parseInt(value, 10) || 0;
    if (type === 'assignment') dispatch(setAssignmentScoreRange([min, 100]));
    if (type === 'video') dispatch(setVideoScoreRange([min, 100]));
    if (type === 'ats') dispatch(setAtsScoreRange([min, 100]));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Controls Area */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <input
            type="text"
            placeholder="Search candidates by name..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full md:max-w-md px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 font-medium whitespace-nowrap">Sort by:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="priority">Priority Level</option>
              <option value="assignmentScore">Assignment Score</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2 border-t border-gray-100">
          {/* Assignment Min Range */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500 flex justify-between">
              <span>Min Assignment</span>
              <span className="text-gray-900">{filters.assignmentScoreRange[0]}+</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.assignmentScoreRange[0]}
              onChange={(e) => handleMinScoreChange('assignment', e.target.value)}
              className="w-full cursor-pointer accent-blue-600"
            />
          </div>
          {/* Video Min Range */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500 flex justify-between">
              <span>Min Video</span>
              <span className="text-gray-900">{filters.videoScoreRange[0]}+</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.videoScoreRange[0]}
              onChange={(e) => handleMinScoreChange('video', e.target.value)}
              className="w-full cursor-pointer accent-blue-600"
            />
          </div>
          {/* ATS Min Range */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500 flex justify-between">
              <span>Min ATS</span>
              <span className="text-gray-900">{filters.atsScoreRange[0]}+</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.atsScoreRange[0]}
              onChange={(e) => handleMinScoreChange('ats', e.target.value)}
              className="w-full cursor-pointer accent-blue-600"
            />
          </div>
          {/* Status Dropdown */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Status</label>
            <select
              value={filters.reviewStatusFilter}
              onChange={(e) => dispatch(setReviewStatusFilter(e.target.value))}
              className="px-2 py-1.5 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Reviewed">Reviewed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-2 text-sm text-gray-700">
        <span>Showing {filteredAndSorted.length} candidates</span>
        {selectedCount > 0 && (
          <span className="font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {selectedCount}/3 selected for comparison
          </span>
        )}
      </div>

      {/* List Area */}
      {filteredAndSorted.length > 0 ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredAndSorted.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                variants={cardVariants}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center p-12 bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
          <div className="text-gray-400 text-5xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">No candidates found</h3>
          <p className="text-sm text-gray-500 text-center max-w-sm">
            Try adjusting your search terms or lowering your minimum score filters to see more results.
          </p>
        </div>
      )}
    </div>
  );
}
