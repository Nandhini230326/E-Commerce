// src/pages/Signup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { signupUser } from "../features/profile/profileSlice";

export default function Signup() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSignup = (e) => {
        e.preventDefault();

        dispatch(signupUser(form));
        navigate("/login");
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "450px" }}>
            <h3>Signup</h3>

            <form className="card p-3 shadow-sm mt-3" onSubmit={handleSignup}>
                <input
                    name="name"
                    placeholder="Name"
                    className="form-control mb-3"
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control mb-3"
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="form-control mb-3"
                    onChange={handleChange}
                    required
                />

                <button className="btn btn-primary w-100">Signup</button>
            </form>
        </div>
    );
}
