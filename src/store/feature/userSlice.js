import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: {
            id:'',
            account:'',
            name:'',
            authority:'',
            elderAccounts:''
        },
    },
    reducers: {
        setLogin: (state, action) => {
            state.user = action.payload;
        },
        setLogout: (state) => {
            state.user = null;
        },
    },
});

export default userSlice.reducer;

export const { setLogin, setLogout } = userSlice.actions;