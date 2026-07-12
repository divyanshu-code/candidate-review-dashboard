import { createSlice } from '@reduxjs/toolkit';

const comparisonSlice = createSlice({
  name: 'comparison',
  initialState: {
    selectedCandidateIds: []
  },
  reducers: {
    toggleCompareSelection: (state, action) => {
      const id = action.payload;
      const index = state.selectedCandidateIds.indexOf(id);
      if (index !== -1) {
        state.selectedCandidateIds.splice(index, 1);
      } else {
        if (state.selectedCandidateIds.length < 3) {
          state.selectedCandidateIds.push(id);
        }
      }
    },
    clearComparison: (state) => {
      state.selectedCandidateIds = [];
    }
  }
});

export const { toggleCompareSelection, clearComparison } = comparisonSlice.actions;
export default comparisonSlice.reducer;
