import { createSlice } from '@reduxjs/toolkit';
import candidatesData from '../../data/candidates.json';
import { calculatePriority } from '../../utils/priorityEngine';

function computeDerivedScores(candidate) {
  if (candidate.assignmentEvaluation) {
    const assignSum = Object.values(candidate.assignmentEvaluation).reduce((a, b) => a + b, 0);
    candidate.assignmentScore = Math.round((assignSum / 30) * 100);
  }
  if (candidate.videoEvaluation) {
    const videoSum = Object.values(candidate.videoEvaluation).reduce((a, b) => a + b, 0);
    candidate.videoScore = Math.round((videoSum / 25) * 100);
  }
}

function applyPriority(candidate) {
  const { priorityScore, priorityLevel, priorityLabel } = calculatePriority(candidate);
  candidate.priorityScore = priorityScore;
  candidate.priorityLevel = priorityLevel;
  candidate.priorityLabel = priorityLabel;
  // Fallback for easy sorting
  candidate.priority = priorityLevel;
  return candidate;
}

const initialState = {
  candidates: candidatesData.map(c => applyPriority({ ...c })),
};

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    updateAssignmentEvaluation: (state, action) => {
      const { id, field, value } = action.payload;
      const candidate = state.candidates.find(c => c.id === id);
      if (candidate) {
        candidate.assignmentEvaluation[field] = value;
        computeDerivedScores(candidate);
        applyPriority(candidate);
      }
    },
    updateVideoEvaluation: (state, action) => {
      const { id, field, value } = action.payload;
      const candidate = state.candidates.find(c => c.id === id);
      if (candidate) {
        candidate.videoEvaluation[field] = value;
        computeDerivedScores(candidate);
        applyPriority(candidate);
      }
    },
    updateReviewStatus: (state, action) => {
      const { id, status } = action.payload;
      const candidate = state.candidates.find(c => c.id === id);
      if (candidate) {
        candidate.reviewStatus = status;
      }
    }
  },
});

export const { updateAssignmentEvaluation, updateVideoEvaluation, updateReviewStatus } = candidatesSlice.actions;
export default candidatesSlice.reducer;
