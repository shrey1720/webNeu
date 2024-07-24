import { createSlice } from "@reduxjs/toolkit";

const initialState = { previousEvent: [], upcomingEvent: [], recentEvent: [] , allEvent:[] };

const eventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {
    setPreviousEvent: (state, action) => {
      state.previousEvent = action.payload;
    },
    setUpcomingEvent: (state, action) => {
      state.upcomingEvent = action.payload;
    },
    setRecentEvent: (state, action) => {
      state.recentEvent = action.payload;
    },
    setAllEvent: (state, action) => {
      state.allEvent = action.payload;
    },
  },
});

export const { setPreviousEvent, setUpcomingEvent, setRecentEvent , setAllEvent } =
  eventSlice.actions;

export default eventSlice.reducer;
