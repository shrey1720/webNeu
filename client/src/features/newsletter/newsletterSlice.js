import { createSlice } from "@reduxjs/toolkit";

const newsletterSlice = createSlice({
  name: "newsletter",
  initialState: {
    allnewsletter: [],
  },
  reducers: {
    setAllnewsletter: (state, action) => {
      state.allnewsletter = action.payload;
    },
  },
});
export const { setAllnewsletter } = newsletterSlice.actions;
export default newsletterSlice.reducer;
