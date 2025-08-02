import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSocietyadminLoginMutation } from '../redux/apis/authApi'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { toast } from 'react-toastify'
import clsx from 'clsx'

const SocietyAdminLogin = () => {
    const navigate = useNavigate()
    const [SocietyadminLogin, { isSuccess, isError, isLoading }] = useSocietyadminLoginMutation()

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: yup.object({
            email: yup.string().required("Enter email"),
            password: yup.string().required("Enter Password"),
        }),
        onSubmit: (values, { resetForm }) => {
            SocietyadminLogin(values)
            resetForm()
        }
    })
    const handleClasses = arg => clsx({
        "form-control my-2": true,
        "is-invalid": formik.touched[arg] && formik.errors[arg],
        "is-valid": formik.touched[arg] && !formik.errors[arg]
    })

    useEffect(() => {
        if (isSuccess) {
            navigate("/societyAdmin")
            toast.success("Society Admin Login Success...!")
        }
    }, [isSuccess])
    return <>
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-200 via-white to-blue-300 p-6">
            <div className="w-full max-w-md rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl p-10 border border-white/40">
                <h2 className="mb-6 text-center text-4xl font-extrabold text-gray-800">Society Admin Login</h2>

                <form onSubmit={formik.handleSubmit} className="space-y-6">
                    {/* Email Field */}
                    <div>
                        <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-indigo-600">
                                📧
                            </span>
                            <input
                                {...formik.getFieldProps("email")}
                                type="email"
                                placeholder="Enter your email"
                                className={`w-full rounded-lg border px-10 py-3 text-gray-800 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 ${formik.touched.email && formik.errors.email ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                        </div>
                        {formik.touched.email && formik.errors.email && (
                            <div className="text-sm text-red-500 mt-1">{formik.errors.email}</div>
                        )}
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-indigo-600">
                                🔒
                            </span>
                            <input
                                {...formik.getFieldProps("password")}
                                type="password"
                                placeholder="Enter your password"
                                className={`w-full rounded-lg border px-10 py-3 text-gray-800 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 ${formik.touched.password && formik.errors.password ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                        </div>
                        {formik.touched.password && formik.errors.password && (
                            <div className="text-sm text-red-500 mt-1">{formik.errors.password}</div>
                        )}
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                            Remember me
                        </label>
                        <a href="/forgot-password" className="text-indigo-600 hover:underline">
                            Forgot Password?
                        </a>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 p-3 text-white font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
                    >
                        Login
                    </button>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <a href="/adminRegister" className="font-semibold text-indigo-600 hover:underline">
                            Sign Up
                        </a>
                    </p>
                </form>
            </div>
        </div>


    </>
}

export default SocietyAdminLogin
