import React from "react";

const AdminLogin = () => {
    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome Back 👋</h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Login to continue to your dashboard
                    </p>
                </div>

                <form className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="you@example.com"
                            className="w-full mt-1 px-4 py-3 bg-white/90 dark:bg-gray-800/70 border border-gray-300 dark:border-gray-700 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:text-white"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="••••••••"
                            className="w-full mt-1 px-4 py-3 bg-white/90 dark:bg-gray-800/70 border border-gray-300 dark:border-gray-700 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:text-white"
                        />
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <label className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <input type="checkbox" className="accent-indigo-500" />
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="text-indigo-600 hover:underline dark:text-indigo-400">
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition duration-300"
                    >
                        Sign In
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                    Don't have an account?{" "}
                    <a href="#" className="text-indigo-600 hover:underline dark:text-indigo-400">
                        Sign up
                    </a>
                </p>
            </div>
        </div>
    );
};

export default AdminLogin;


