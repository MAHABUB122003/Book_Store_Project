import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Link } from "react-router-dom";
import getBaseUrl from "../utils/baseURL";
import { useNavigate } from "react-router-dom";
import { FiLock, FiUser } from "react-icons/fi";
import { FaShieldHalved } from "react-icons/fa6";
import Swal from "sweetalert2";

const AdminLogin = () => {
    const [message, setMessage] = useState("");
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            const response = await axios.post(`${getBaseUrl()}/api/auth/admin`, data, {
                headers: { 'Content-Type': 'application/json' },
            });
            const auth = response.data;
            if (auth.token) {
                localStorage.setItem('token', auth.token);
                setTimeout(() => {
                    localStorage.removeItem('token');
                    Swal.fire({
                        icon: "info",
                        title: "Session Expired",
                        text: "Your session has expired. Please login again.",
                    });
                    navigate("/admin");
                }, 3600 * 1000);
            }

            Swal.fire({
                icon: "success",
                title: "Admin Login Successful",
                text: `Welcome back, ${auth.user?.username || "Admin"}!`,
                timer: 2000,
                showConfirmButton: false,
            });
            navigate("/dashboard");
        } catch (error) {
            setMessage("Please provide a valid username and password");
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-secondary bg-hero-pattern py-10">
            <div className="w-full max-w-md mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-navy overflow-hidden">
                    {/* Header */}
                    <div className="bg-secondary text-white px-8 py-6 flex flex-col items-center text-center">
                        <span className="grid place-items-center size-14 rounded-2xl bg-primary text-secondary mb-3">
                            <FaShieldHalved className="size-7" />
                        </span>
                        <h2 className="font-heading text-2xl font-bold">Admin Panel</h2>
                        <p className="text-sm text-gray-400 mt-1">ReadVerse Management Console</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="px-8 py-6">
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="username">Username</label>
                            <div className="relative">
                                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    {...register("username", { required: "Username is required" })}
                                    type="text" name="username" id="username"
                                    placeholder="Enter username"
                                    className="input-field !pl-10"
                                />
                            </div>
                            {errors.username && <p className="text-xs text-red-500 mt-1">{errors.username.message}</p>}
                        </div>

                        <div className="mb-5">
                            <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="password">Password</label>
                            <div className="relative">
                                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    {...register("password", { required: "Password is required" })}
                                    type="password" name="password" id="password"
                                    placeholder="Enter password"
                                    className="input-field !pl-10"
                                />
                            </div>
                            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
                        </div>

                        {message && <p className="text-red-500 text-xs italic mb-3">{message}</p>}

                        <button className="btn-primary w-full !py-3">
                            Login to Dashboard
                        </button>
                    </form>

                    <div className="px-8 pb-6 text-center">
                        <Link to="/" className="text-sm text-gray-500 hover:text-primary transition">
                            ← Back to store
                        </Link>
                    </div>
                </div>
                <p className="mt-6 text-center text-gray-400 text-xs">
                    © {new Date().getFullYear()} ReadVerse. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default AdminLogin;
