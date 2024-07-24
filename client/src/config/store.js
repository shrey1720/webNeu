import {configureStore} from "@reduxjs/toolkit"
import teamReducer from "../features/team/teamSlice"
import resourceReducer from "../features/resources/resourceSlice";
import eventReducer from "../features/event/eventSlice";
import counterReducer from "../features/counter/counterSlice";
import userReducer from "../features/user/userSlice";
import usersReducer from "../features/users/usersSlice";
import feedbackReducer from "../features/feedback/feedbackSlice";
import newsletterReducer from "../features/newsletter/newsletterSlice";

export const store = configureStore({
  reducer: {
    team: teamReducer,
    resource: resourceReducer,
    event:eventReducer,
    counter:counterReducer,
    user: userReducer,
    users: usersReducer,
    feedback: feedbackReducer,
    newsletter: newsletterReducer,
  },
});