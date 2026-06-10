import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    allEvent: [],
    error: null
}

const allEventSlice = createSlice({
    name: "allEvent",
    initialState,
    reducers: {
        setAllEvents: (state, action) => {
            state.allEvent = action.payload
        },
        setErrorForAllEvents: (state, action) => {
            state.error = action.payload
        },
        removeAllEvents: (state) => {
            state.allEvent = []
        }
    }
})

export const { setAllEvents, setErrorForAllEvents, removeAllEvents } = allEventSlice.actions
export default allEventSlice.reducer