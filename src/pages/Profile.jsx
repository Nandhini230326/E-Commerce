// src/pages/Profile.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../features/profile/profileSlice";

export default function Profile() {
    const dispatch = useDispatch();
    const { loggedUser } = useSelector((state) => state.profile);

    if (!loggedUser) return <h3 className="mt-5 text-center">Please Login</h3>;

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <div className="card p-3 shadow-sm">
                <h3>Profile</h3>
                <p><b>Name:</b> {loggedUser.name}</p>
                <p><b>Email:</b> {loggedUser.email}</p>

                <button
                    className="btn btn-danger mt-3"
                    onClick={() => dispatch(logoutUser())}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
