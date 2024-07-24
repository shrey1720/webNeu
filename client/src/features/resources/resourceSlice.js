import { createSlice } from "@reduxjs/toolkit";

const initialState = { resources: [] };

const resourceSlice = createSlice({
  name: "resource",
  initialState: initialState,
  reducers: {
    setResources: (state, action) => {
      state.resources = action.payload;
    },
  },
});

export const { setResources } = resourceSlice.actions;

export default resourceSlice.reducer;
