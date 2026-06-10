import { configureStore } from "@reduxjs/toolkit"
import userReducer from "../features/user/userSlice.jsx"
import friendReducer from "../features/user/friendDetailSlice.jsx"
import userEventReducer from "../features/events/userEventSlice.jsx"
import allEventsReducer from "../features/events/allEventSlice.jsx"

export const store = configureStore({
    reducer: {
        user: userReducer,
        friend: friendReducer,
        userEvents: userEventReducer,
        allEvents: allEventsReducer
    },
})
