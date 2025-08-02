import React from "react";

const ResidencyLogin = () => {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center px-4">
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl max-w-md w-full p-8">
                <h2 className="text-2xl font-bold text-center text-indigo-600 dark:text-white mb-6">
                    SocietyConnect Login
                </h2>

                <form className="space-y-5">
                    <div>
                        <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="resident@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="flex justify-between text-sm">
                        <label className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                            <input type="checkbox" className="form-checkbox" />
                            Remember me
                        </label>
                        <a href="#" className="text-indigo-500 hover:underline">
                            Forgot Password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
                    >
                        Login
                    </button>
                </form>

                <p className="text-sm text-center text-gray-600 dark:text-gray-400 mt-6">
                    Don't have an account?{" "}
                    <a href="#" className="text-indigo-500 hover:underline">
                        Register here
                    </a>
                </p>
            </div>
        </div>
    );
};

export default ResidencyLogin;
