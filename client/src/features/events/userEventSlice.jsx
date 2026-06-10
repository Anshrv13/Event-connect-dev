import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userEvents: [],
    error: null,
}

const userEventSlice = createSlice({
    name: "userEvent",
    initialState,
    reducers: {
        setUserEvents: (state, action) => {
            state.userEvents = action.payload
        },
        setErrorForUserEvents: (state, action) => {
            state.error = action.payload
        },
        removeUserEvents: (state) => {
            state.userEvents = []
        }
    }
})

export const { setUserEvents, setErrorForUserEvents, removeUserEvents } = userEventSlice.actions
export default userEventSlice.reducer