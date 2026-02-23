// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/profile/profileSlice";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { users } = useSelector((state) => state.profile);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLogin = (e) => {
        e.preventDefault();

        const found = users.find(
            (u) => u.email === form.email && u.password === form.password
        );

        if (!found) {
            alert("Account not found. Please Signup.");
            return;
        }

        dispatch(loginUser(found));
        alert("Login Successful!");
        navigate("/profile");
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "450px" }}>
            <h3>Login</h3>

            <form className="card p-3 shadow-sm mt-3" onSubmit={handleLogin}>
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

                <button className="btn btn-success w-100">Login</button>
            </form>
        </div>
    );
}
