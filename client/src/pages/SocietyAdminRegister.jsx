import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSocietyadminRegisterMutation } from '../redux/apis/authApi'
import * as yup from "yup"
import { useFormik } from 'formik'
import clsx from 'clsx'
import { toast } from 'react-toastify'

const SocietyAdminRegister = () => {
    const navigate = useNavigate()
    const [SocietyAdminRegister, { isSuccess, isError, isLoading, error }] = useSocietyadminRegisterMutation()

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            mobile: "",
            gender: "",
            password: ""
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter name"),
            email: yup.string().email("Invalid email").required("Enter email"),
            mobile: yup.string().required("Enter mobile"),
            gender: yup.string().required("Select gender"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: (values, { resetForm }) => {
            SocietyAdminRegister(values)
            resetForm()
        }
    })

    const handleClasses = arg => clsx(
        "w-full rounded-lg border p-3 shadow-sm focus:outline-none focus:ring-2", {
        "border-red-500 ring-red-200": formik.touched[arg] && formik.errors[arg],
        "border-green-500 ring-green-200": formik.touched[arg] && !formik.errors[arg],
        "border-gray-300 focus:ring-indigo-500": !formik.touched[arg]
    })
    useEffect(() => {
        if (isSuccess) {
            navigate("/societyadminLogin")
            toast.success("Society Admin Register Success...!")
        }
    }, [isSuccess])
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 p-6">
            <div className="w-full max-w-2xl rounded-2xl bg-white p-10 shadow-2xl">
                <h2 className="mb-8 text-center text-3xl font-bold text-gray-800">Create Society Admin Account</h2>
                <form onSubmit={formik.handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-1 font-medium text-gray-700">Full Name</label>
                            <input
                                {...formik.getFieldProps("name")}
                                type="text"
                                placeholder="John Doe"
                                className={handleClasses("name")}
                            />
                            {formik.touched.name && formik.errors.name && (
                                <div className="text-sm text-red-500 mt-1">{formik.errors.name}</div>
                            )}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-700">Email Address</label>
                            <input
                                {...formik.getFieldProps("email")}
                                type="email"
                                placeholder="you@example.com"
                                className={handleClasses("email")}
                            />
                            {formik.touched.email && formik.errors.email && (
                                <div className="text-sm text-red-500 mt-1">{formik.errors.email}</div>
                            )}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-700">Mobile</label>
                            <input
                                {...formik.getFieldProps("mobile")}
                                type="text"
                                placeholder="Enter contact number"
                                className={handleClasses("mobile")}
                            />
                            {formik.touched.mobile && formik.errors.mobile && (
                                <div className="text-sm text-red-500 mt-1">{formik.errors.mobile}</div>
                            )}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-700">Password</label>
                            <input
                                {...formik.getFieldProps("password")}
                                type="password"
                                placeholder="••••••••"
                                className={handleClasses("password")}
                            />
                            {formik.touched.password && formik.errors.password && (
                                <div className="text-sm text-red-500 mt-1">{formik.errors.password}</div>
                            )}
                        </div>

                        <div className="md:col-span-2">
                            <label className="block mb-1 font-medium text-gray-700">Gender</label>
                            <select
                                {...formik.getFieldProps("gender")}
                                className={handleClasses("gender")}
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                            {formik.touched.gender && formik.errors.gender && (
                                <div className="text-sm text-red-500 mt-1">{formik.errors.gender}</div>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 p-3 text-white font-semibold hover:bg-indigo-700 transition duration-300"
                    >
                        {isLoading ? "Registering..." : "Sign Up"}
                    </button>

                    <p className="text-center text-sm text-gray-600">
                        Already have an account?{" "}
                        <a href="/societyadminLogin" className="font-semibold text-indigo-600 hover:underline">
                            Login
                        </a>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default SocietyAdminRegister
