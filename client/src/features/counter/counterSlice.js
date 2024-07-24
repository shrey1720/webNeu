import { createSlice } from "@reduxjs/toolkit";


const initialState = { userCount: 0, deletedUserCount: 0 };

const counterSlice = createSlice({
  name: "counter",
  initialState: initialState,
  reducers: {
    setCounter: (state, action) => {
      state.userCount = action.payload.userCount;
      state.deletedUserCount = action.payload.deletedUserCount;
    },
  },
});

export const { setCounter } = counterSlice.actions;

export default counterSlice.reducer;
