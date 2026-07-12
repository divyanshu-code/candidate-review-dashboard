'use client';

import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { updateAssignmentEvaluation } from '@/redux/slices/candidatesSlice';

const EVALUATION_FIELDS = [
  { key: 'uiQuality', label: 'UI Quality' },
  { key: 'componentStructure', label: 'Component Structure' },
  { key: 'stateHandling', label: 'State Handling' },
  { key: 'edgeCaseHandling', label: 'Edge-case Handling' },
  { key: 'responsiveness', label: 'Responsiveness' },
  { key: 'accessibilityAwareness', label: 'Accessibility Awareness' },
];

export default function AssignmentEvaluationPanel({ candidateId }) {
  const dispatch = useDispatch();
  const candidate = useSelector((state) => 
    state.candidates.candidates.find(c => c.id === candidateId)
  );

  if (!candidate || !candidate.assignmentEvaluation) {
    return null;
  }

  const handleSliderChange = (field, value) => {
    dispatch(updateAssignmentEvaluation({
      id: candidateId,
      field,
      value: parseInt(value, 10)
    }));
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex items-center justify-between pb-2 border-b border-gray-100">
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Assignment Evaluation</h4>
        <span className="text-xs text-gray-500 font-medium">Scale: 0-5</span>
      </div>

      <div className="flex flex-col gap-6">
        {EVALUATION_FIELDS.map(({ key, label }) => {
          const value = candidate.assignmentEvaluation[key];
          
          return (
            <div key={key} className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label htmlFor={key} className="text-sm font-medium text-gray-700">
                  {label}
                </label>
                {/* Framer motion pulse effect when value changes */}
                <motion.span
                  key={value}
                  initial={{ scale: 1.3, color: '#2563eb' }}
                  animate={{ scale: 1, color: '#111827' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                  className="inline-flex items-center justify-center w-6 h-6 rounded bg-gray-100 text-sm font-bold text-gray-900"
                >
                  {value}
                </motion.span>
              </div>
              <input
                id={key}
                type="range"
                min="0"
                max="5"
                step="1"
                value={value}
                onChange={(e) => handleSliderChange(key, e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all"
              />
              <div className="flex justify-between px-1 text-[10px] text-gray-400 font-medium">
                <span>Poor (0)</span>
                <span>Excellent (5)</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
