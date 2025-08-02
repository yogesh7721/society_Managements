import clsx from 'clsx'
import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import * as yup from 'yup'
import { useTenantLoginMutation } from '../../../redux/apis/authApi'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'



const TenantLogin = () => {
    const navigate = useNavigate()

    const [TenantLogin, { isSuccess, isLoading, isError, error }] = useTenantLoginMutation()
    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        validationSchema: yup.object({
            email: yup.string().email("Invalid email").required("Enter email"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: (values, { resetForm }) => {
            TenantLogin(values)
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
            navigate("/societyAdmin")
            toast.success("Tenant Login Success...!")
        }
    }, [isSuccess])
    return <>
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-200 p-6">
            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl">
                <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">Tenant Login</h2>

                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <input {...formik.getFieldProps("email")} type="email" placeholder="you@example.com" className={`${handleClasses("email")} text-sm py-1 px-2 h-8`} />
                        {formik.touched.email && formik.errors.email && <div className="text-xs text-red-500 mt-1">{formik.errors.email}</div>}
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        <input {...formik.getFieldProps("password")} type="password" placeholder="••••••••" className={`${handleClasses("password")} text-sm py-1 px-2 h-8`} />
                        {formik.touched.password && formik.errors.password && <div className="text-xs text-red-500 mt-1">{formik.errors.password}</div>}
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                            Remember me
                        </label>
                        <a href="/forgot-password" className="text-indigo-600 hover:underline">
                            Forgot Password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 p-3 text-white font-semibold hover:bg-indigo-700 transition duration-300"
                    >
                        Login
                    </button>

                    <p className="text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <a href="/societyAdmin/tenantRegister" className="font-semibold text-indigo-600 hover:underline">
                            Sign Up
                        </a>
                    </p>
                </form>
            </div>
        </div>

    </>
}

export default TenantLogin
