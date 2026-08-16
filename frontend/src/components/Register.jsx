import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaBookOpen } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import Swal from "sweetalert2";

const Register = () => {
    const [message, setMessage] = useState("");
    const { registerUser, signInWithGoogle } = useAuth();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    const password = watch("password");

    const onSubmit = async (data) => {
        try {
            await registerUser(data.email, data.password);
            Swal.fire({
                icon: "success",
                title: "Account Created!",
                text: "Your account has been created successfully.",
                timer: 2000,
                showConfirmButton: false,
            });
            navigate("/");
        } catch (error) {
            setMessage("Please provide a valid email and password");
            console.error(error);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            await signInWithGoogle();
            Swal.fire({
                icon: "success",
                title: "Welcome!",
                text: "You have logged in successfully.",
                timer: 2000,
                showConfirmButton: false,
            });
            navigate("/");
        } catch (error) {
            alert("Google sign in failed!");
            console.error(error);
        }
    };

    return (
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-10">
            <div className="w-full max-w-md mx-auto">
                <div className="bg-white rounded-2xl shadow-card p-8">
                    <div className="text-center mb-8">
                        <span className="grid place-items-center size-14 mx-auto rounded-2xl bg-primary text-secondary mb-4">
                            <FaBookOpen className="size-7" />
                        </span>
                        <h2 className="font-heading text-2xl font-bold text-secondary">Create Account</h2>
                        <p className="text-sm text-gray-500 mt-1">Join ReadVerse and start discovering great books</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">Email</label>
                            <input
                                {...register("email", { required: "Email is required" })}
                                type="email" name="email" id="email"
                                placeholder="Email Address"
                                className="input-field"
                            />
                            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="password">Password</label>
                            <input
                                {...register("password", { required: "Password is required", minLength: { value: 6, message: "Must be at least 6 characters" } })}
                                type="password" name="password" id="password"
                                placeholder="Password"
                                className="input-field"
                            />
                            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="confirm">Confirm Password</label>
                            <input
                                {...register("confirm", {
                                    required: "Please confirm your password",
                                    validate: (value) => value === password || "Passwords do not match",
                                })}
                                type="password" name="confirm" id="confirm"
                                placeholder="Confirm Password"
                                className="input-field"
                            />
                            {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm.message}</p>}
                        </div>

                        {message && <p className="text-red-500 text-xs italic mb-3">{message}</p>}

                        <button className="btn-navy w-full !py-3">
                            Create Account
                        </button>
                    </form>

                    <div className="flex items-center gap-3 my-5">
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-xs text-gray-400">or continue with</span>
                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    <button
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center gap-2 border-2 border-gray-200 py-3 rounded-lg text-secondary font-semibold hover:border-primary hover:bg-cream transition"
                    >
                        <FaGoogle className="mr-2 text-[#EA4335]" />
                        Sign up with Google
                    </button>

                    <p className="text-sm text-center text-gray-600 mt-6">
                        Already have an account?{" "}
                        <Link to="/login" className="text-primary font-semibold hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
