import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    friendDetails: {
        _id: null,
        name: null,
        email: null,
        role: null,
        isActive: null
    },
}

const friendDetailSlice = createSlice({
    name: "friendDetail",
    initialState,
    reducers: {
        setFriendDetails: (state, action) => {
            state.friendDetails = action.payload
        },
        removeFriendDetails: (state) => {
            state.friendDetails = { id: null, name: null, email: null, role: null, isActive: null }
        },
    }
})

export const { setFriendDetails, removeFriendDetails } = friendDetailSlice.actions
export default friendDetailSlice.reducer
