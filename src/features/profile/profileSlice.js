// src/features/profile/profileSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Read stored users safely
const storedUsers = JSON.parse(localStorage.getItem("users"));
const storedLogged = JSON.parse(localStorage.getItem("loggedUser"));

const profileSlice = createSlice({
    name: "profile",
    initialState: {
        users: Array.isArray(storedUsers) ? storedUsers : [],
        loggedUser: storedLogged || null,
        isLoggedIn: storedLogged ? true : false,
    },

    reducers: {
        signupUser: (state, action) => {
            const exists = state.users.find(u => u.email === action.payload.email);

            if (exists) {
                alert("Email already exists!");
                return;
            }

            state.users.push(action.payload);
            localStorage.setItem("users", JSON.stringify(state.users));

            alert("Signup Successful!");
        },

        loginUser: (state, action) => {
            state.loggedUser = action.payload;
            state.isLoggedIn = true;

            localStorage.setItem("loggedUser", JSON.stringify(action.payload));
        },

        logoutUser: (state) => {
            state.loggedUser = null;
            state.isLoggedIn = false;

            localStorage.removeItem("loggedUser");
        },

        updateProfile: (state, action) => {
            state.loggedUser = { ...state.loggedUser, ...action.payload };
            localStorage.setItem("loggedUser", JSON.stringify(state.loggedUser));
        }
    }
});

export const { signupUser, loginUser, logoutUser, updateProfile } = profileSlice.actions;
export default profileSlice.reducer;
