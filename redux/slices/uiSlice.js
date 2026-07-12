import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activeCandidateId: null,
    isDetailPanelOpen: false,
  },
  reducers: {
    openCandidateDetail: (state, action) => {
      state.activeCandidateId = action.payload;
      state.isDetailPanelOpen = true;
    },
    closeCandidateDetail: (state) => {
      state.activeCandidateId = null;
      state.isDetailPanelOpen = false;
    }
  }
});

export const { openCandidateDetail, closeCandidateDetail } = uiSlice.actions;
export default uiSlice.reducer;
