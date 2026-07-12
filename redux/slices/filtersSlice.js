import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchTerm: '',
  assignmentScoreRange: [0, 100],
  videoScoreRange: [0, 100],
  atsScoreRange: [0, 100],
  reviewStatusFilter: 'All',
  sortBy: 'priority'
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => { state.searchTerm = action.payload; },
    setAssignmentScoreRange: (state, action) => { state.assignmentScoreRange = action.payload; },
    setVideoScoreRange: (state, action) => { state.videoScoreRange = action.payload; },
    setAtsScoreRange: (state, action) => { state.atsScoreRange = action.payload; },
    setReviewStatusFilter: (state, action) => { state.reviewStatusFilter = action.payload; },
    setSortBy: (state, action) => { state.sortBy = action.payload; },
    resetFilters: () => initialState
  }
});

export const { 
  setSearchTerm, setAssignmentScoreRange, setVideoScoreRange, 
  setAtsScoreRange, setReviewStatusFilter, setSortBy, resetFilters 
} = filtersSlice.actions;
export default filtersSlice.reducer;
