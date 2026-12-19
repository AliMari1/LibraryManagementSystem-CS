
import React, { useState } from "react";

const Login = ({ onLoginSuccess }) => {

    const [isLoginMode, setIsLoginMode] = useState(true);

    // Store accounts temporarily while the app is running
    const [accounts, setAccounts] = useState([]);

    // Form information
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Messages
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    // Switch between Login and Sign Up
    const switchMode = (mode) => {
        setIsLoginMode(mode);
        setMessage("");
        setPassword("");
        setConfirmPassword("");
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage("");

        // SIGN UP
        if (!isLoginMode) {

            // Check passwords
            if (password !== confirmPassword) {
                setIsSuccess(false);
                setMessage("Passwords do not match!");
                return;
            }

            // Check if account already exists
            const existingAccount = accounts.find(
                (account) => account.email === email
            );

            if (existingAccount) {
                setIsSuccess(false);
                setMessage("An account with this email already exists!");
                return;
            }

            // Create new account
            const newAccount = {
                fullName,
                email,
                password
            };

            setAccounts((prevAccounts) => [
                ...prevAccounts,
                newAccount
            ]);

            setIsSuccess(true);
            setMessage("Account created successfully! You can now login.");

            // Clear form and switch to login
            setFullName("");
            setPassword("");
            setConfirmPassword("");
            setIsLoginMode(true);
        }

        // LOGIN
        else {

            const foundAccount = accounts.find(
                (account) =>
                    account.email === email &&
                    account.password === password
            );

            if (foundAccount) {
                setIsSuccess(true);
                setMessage(`Welcome back, ${foundAccount.fullName}!`);

                // Send the logged-in user to App.jsx
                onLoginSuccess(foundAccount);

                setPassword("");
            } else {
                setIsSuccess(false);
                setMessage("Invalid email or password!");
            }
        }
    };

    return (

       <div className="w-full flex items-center justify-center p-4">

            {/* Login Card */}
            <div className="w-full max-w-[430px] bg-white/95 backdrop-blur-lg p-8 rounded-3xl shadow-2xl animate-fade-in">

                {/* Header */}
                <div className="flex justify-center mb-6">
                    <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-700 to-cyan-500 bg-clip-text text-transparent">
                        {isLoginMode ? "Welcome Back" : "Create Account"}
                    </h2>
                </div>

                {/* Tabs */}
                <div className="relative flex h-12 mb-8 border border-gray-200 rounded-full overflow-hidden">

                    <button
                        type="button"
                        onClick={() => switchMode(true)}
                        className={`w-1/2 flex items-center justify-center text-lg font-semibold transition-all z-10 ${
                            isLoginMode ? "text-white" : "text-gray-700"
                        }`}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        onClick={() => switchMode(false)}
                        className={`w-1/2 flex items-center justify-center text-lg font-semibold transition-all z-10 ${
                            !isLoginMode ? "text-white" : "text-gray-700"
                        }`}
                    >
                        Sign Up
                    </button>

                    {/* Animated Slider */}
                    <div
                        className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-purple-700 to-cyan-400 transition-all duration-500 ease-in-out ${
                            isLoginMode ? "left-0" : "left-1/2"
                        }`}
                    ></div>

                </div>

                {/* Form */}
                <form
                    className="space-y-5"
                    onSubmit={handleSubmit}
                >

                    {/* Full Name */}
                    {!isLoginMode && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                            className="w-full p-3 border-b-2 border-gray-200 outline-none focus:border-purple-500 transition-all placeholder-gray-400"
                        />
                    )}

                    {/* Email */}
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full p-3 border-b-2 border-gray-200 outline-none focus:border-purple-500 transition-all placeholder-gray-400"
                    />

                    {/* Password */}
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full p-3 border-b-2 border-gray-200 outline-none focus:border-purple-500 transition-all placeholder-gray-400"
                    />

                    {/* Confirm Password */}
                    {!isLoginMode && (
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="w-full p-3 border-b-2 border-gray-200 outline-none focus:border-purple-500 transition-all placeholder-gray-400"
                        />
                    )}

                    {/* Forgot Password */}
                    {isLoginMode && (
                        <div className="text-right">
                            <p className="text-purple-600 hover:text-cyan-500 hover:underline cursor-pointer transition">
                                Forgot password?
                            </p>
                        </div>
                    )}

                    {/* Success / Error Message */}
                    {message && (
                        <p className={`text-center text-sm font-medium ${
                            isSuccess ? "text-green-600" : "text-red-500"
                        }`}>
                            {message}
                        </p>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full p-3 bg-gradient-to-r from-purple-700 via-purple-500 to-cyan-400 text-white rounded-full text-lg font-semibold shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300"
                    >
                        {isLoginMode ? "Login" : "Create Account"}
                    </button>

                    {/* Switch Mode */}
                    <p className="text-center text-gray-600 pt-2">
                        {isLoginMode
                            ? "Don't have an account? "
                            : "Already have an account? "}

                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                switchMode(!isLoginMode);
                            }}
                            className="font-semibold text-purple-600 hover:text-cyan-500 hover:underline transition"
                        >
                            {isLoginMode ? "Sign up now" : "Login"}
                        </a>
                    </p>

                </form>

            </div>

        </div>
    );
};

export default Login;
