import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: {
        id: null,
        name: null,
        email: null,
        role: null,
        location: null,
    },
    isAuthenticated: false,
    error: null,
    friendID: null,
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
            state.isAuthenticated = true
        },
        logOutUser: (state) => {
            state.user = { id:null, name:null, email: null, role: null, location: null }
            state.friendID = null
            state.isAuthenticated = false
        },
        setAuthError: (state, action) => {
            state.error = action.payload;
        },
        setFriendID: (state, action) => {
            state.friendID = action.payload
        }
    }
})

export const { setUser, logOutUser, setAuthError, setFriendID } = userSlice.actions
export default userSlice.reducer