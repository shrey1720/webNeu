import { createSlice } from "@reduxjs/toolkit";

const initialState = { teamMembers: [] };

const teamSlice = createSlice({
  name: "team",
  initialState: initialState,
  reducers: {
    setTeamMembers: (state, action) => {
      state.teamMembers = action.payload;
    },
  },
});

export const { setTeamMembers } = teamSlice.actions;

export default teamSlice.reducer;
