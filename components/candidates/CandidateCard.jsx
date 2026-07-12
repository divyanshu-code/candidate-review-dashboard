'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import PriorityBadge from '@/components/common/PriorityBadge';
import { toggleCompareSelection } from '@/redux/slices/comparisonSlice';
import { openCandidateDetail } from '@/redux/slices/uiSlice';

export default function CandidateCard({ candidate, variants }) {
  const dispatch = useDispatch();
  const selectedCandidateIds = useSelector((state) => state.comparison.selectedCandidateIds);
  
  const isSelected = selectedCandidateIds.includes(candidate.id);
  const isCompareDisabled = !isSelected && selectedCandidateIds.length >= 3;

  const handleCompareToggle = (e) => {
    e.stopPropagation();
    if (!isCompareDisabled || isSelected) {
      dispatch(toggleCompareSelection(candidate.id));
    }
  };

  const handleCardClick = () => {
    dispatch(openCandidateDetail(candidate.id));
  };



  return (
    <motion.div
      variants={variants}
      layout
      whileHover={{ y: -4, scale: 1.01 }}
      className={`group bg-white/80 backdrop-blur-lg rounded-2xl border p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 cursor-pointer transition-all duration-300 ${
        isSelected 
          ? 'border-blue-400 bg-blue-50/50 shadow-[0_0_20px_rgba(59,130,246,0.15)] ring-1 ring-blue-400/50' 
          : 'border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:border-gray-200/80'
      }`}
      onClick={handleCardClick}
    >
      {/* Compare Checkbox & Avatar/Name */}
      <div className="flex items-center gap-5 w-full sm:w-1/3">
        <label className="flex items-center cursor-pointer relative" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={isSelected}
            disabled={isCompareDisabled}
            onChange={handleCompareToggle}
            className="peer w-6 h-6 rounded-md border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-40 transition-all cursor-pointer shadow-sm"
          />
        </label>
        
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-lg font-bold text-gray-700 shrink-0 shadow-inner">
            {candidate.avatarInitials}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-gray-900 text-lg tracking-tight truncate group-hover:text-blue-600 transition-colors">{candidate.name}</h3>
            <p className="text-xs font-medium text-gray-500 truncate mt-0.5">{candidate.college}</p>
          </div>
        </div>
      </div>

      {/* Scores */}
      <div className="flex items-center justify-between sm:justify-center gap-4 sm:gap-8 w-full sm:w-auto sm:flex-1 bg-gray-50/50 sm:bg-transparent p-3 sm:p-0 rounded-xl">
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Assignment</span>
          <span className="font-black text-gray-800 text-xl">{candidate.assignmentScore}</span>
        </div>
        <div className="w-px h-8 bg-gray-200 hidden sm:block" />
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Video</span>
          <span className="font-black text-gray-800 text-xl">{candidate.videoScore}</span>
        </div>
        <div className="w-px h-8 bg-gray-200 hidden sm:block" />
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">ATS</span>
          <span className="font-black text-gray-800 text-xl">{candidate.atsScore}</span>
        </div>
      </div>

      {/* Priority Badge */}
      <div className="w-full sm:w-auto flex justify-end sm:min-w-[160px]">
        <PriorityBadge level={candidate.priorityLevel} label={candidate.priorityLabel} />
      </div>
    </motion.div>
  );

}
