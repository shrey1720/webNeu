import { createSlice } from "@reduxjs/toolkit";


const feedbackSlice = createSlice({
  name: "feedback",
  initialState: {
    allFeedback: [],
  },
  reducers: {
    setAllFeedback: (state, action) => {
      state.allFeedback = action.payload;
    },
  },
});
export const { setAllFeedback } = feedbackSlice.actions;
export default feedbackSlice.reducer;
