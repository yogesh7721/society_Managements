

import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import * as yup from "yup"
import { useFormik } from 'formik'
import clsx from 'clsx'
import { toast } from 'react-toastify'
import { useTenantRegisterMutation } from '../../../redux/apis/authApi'

const TenantRegister = () => {
    const navigate = useNavigate()
    const [TenantRegister, { isSuccess, isError, isLoading, error }] = useTenantRegisterMutation()

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            mobile: "",
            gender: "",
            password: "",
            date: "",
            flatNumber: "",
            type: "",
            moveindate: "",
            moveoutdate: "",
            paymentAmount: "",
            maintenanceAmount: "",
            paymentDate: "",
            paymentStatus: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter name"),
            email: yup.string().email("Invalid email").required("Enter email"),
            mobile: yup.string().required("Enter mobile"),
            gender: yup.string().required("Select gender"),
            password: yup.string().required("Enter password"),
            date: yup.string().required("Select date"),
            flatNumber: yup.string().required("Choose flat"),
            type: yup.string().required("Select type"),
            moveindate: yup.string().required("Select move in date"),
            moveoutdate: yup.string().required("Select move out date"),
            paymentAmount: yup.string().required("Enter payment amount"),
            maintenanceAmount: yup.string().required("Enter maintenance amount"),
            paymentDate: yup.string().required("Select payment date"),
            paymentStatus: yup.string().required("Select payment status"),
        }),
        // onSubmit: async (values, { resetForm }) => {

        //     TenantRegister(values);
        //     resetForm();
        // }

        onSubmit: async (values, { resetForm }) => {
            try {
                // console.log("----", values);
                // const res = await fetch(`/api/flat/check?flatNumber=${encodeURIComponent(values.flatNumber)}`)
                // const data = await res.json()

                // if (data?.isBooked) {
                //     toast.error("This flat already book...")
                //     return
                // }

                TenantRegister(values)
                resetForm()
            } catch (err) {
                toast.error("This flat already book.")
            }
        }
    });


    const handleClasses = arg => clsx(
        "w-full rounded-lg border p-3 shadow-sm focus:outline-none focus:ring-2", {
        "border-red-500 ring-red-200": formik.touched[arg] && formik.errors[arg],
        "border-green-500 ring-green-200": formik.touched[arg] && !formik.errors[arg],
        "border-gray-300 focus:ring-indigo-500": !formik.touched[arg]
    })
    useEffect(() => {
        if (isSuccess) {
            navigate("/societyAdmin/tenantLogin")
            toast.success("Tenant Register Success...!")
        }
    }, [isSuccess])
    return (
        <div className="relative  bg-gradient-to-br from-indigo-100 via-blue-200 to-purple-200 flex items-center justify-center px-4 py-10">
            {/* Background Image */}
            <img
                src="https://i2.wp.com/mysocietyclub.com/blog/wp-content/uploads/2019/03/Building-2.jpg?fit=1920%2C1272&ssl=1"
                alt="Society"
                className="absolute inset-0 w-full h-full object-cover "
            />
            <div className="absolute inset-0 " />

            {/* Form Card */}
            <div className="relative z-10 w-full max-w-5xl rounded-2xl bg-white  backdrop-blur-xl p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.2)] border border-white/30">
                <h2 className="mb-6 text-center text-2xl font-bold text-indigo-900">Create Tenant Account</h2>

                <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    {/* Full Name */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Full Name</label>
                        <input
                            {...formik.getFieldProps("name")}
                            placeholder="Enter full name"
                            className={`${handleClasses("name")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.name && formik.errors.name && <p className="text-xs text-red-500 mt-1">{formik.errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Email</label>
                        <input
                            {...formik.getFieldProps("email")}
                            type="email"
                            placeholder="you@example.com"
                            className={`${handleClasses("email")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.email && formik.errors.email && <p className="text-xs text-red-500 mt-1">{formik.errors.email}</p>}
                    </div>

                    {/* Mobile */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Mobile</label>
                        <input
                            {...formik.getFieldProps("mobile")}
                            placeholder="Enter mobile number"
                            className={`${handleClasses("mobile")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.mobile && formik.errors.mobile && <p className="text-xs text-red-500 mt-1">{formik.errors.mobile}</p>}
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Gender</label>
                        <select
                            {...formik.getFieldProps("gender")}
                            className={`${handleClasses("gender")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                        {formik.touched.gender && formik.errors.gender && <p className="text-xs text-red-500 mt-1">{formik.errors.gender}</p>}
                    </div>

                    {/* Flat Number */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Flat Number</label>
                        <select
                            {...formik.getFieldProps("flatNumber")}
                            className={`${handleClasses("flatNumber")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        >
                            <option value="">Choose Flat</option>
                            <option value="101 Block A">101 Block A</option>
                            <option value="102 Block A">102 Block A</option>
                            <option value="103 Block A">103 Block A</option>
                            <option value="104 Block A">104 Block A</option>
                            <option value="105 Block A">105 Block A</option>
                            <option value="201 Block B">201 Block B</option>
                            <option value="202 Block B">202 Block B</option>
                            <option value="203 Block B">203 Block B</option>
                            <option value="204 Block B">204 Block B</option>
                            <option value="205 Block B">205 Block B</option>
                            <option value="301 Block C">301 Block C</option>
                            <option value="302 Block C">302 Block C</option>
                            <option value="303 Block C">303 Block C</option>
                            <option value="304 Block C">304 Block C</option>
                            <option value="305 Block C">305 Block C</option>
                        </select>
                        {formik.touched.flatNumber && formik.errors.flatNumber && <p className="text-xs text-red-500 mt-1">{formik.errors.flatNumber}</p>}
                    </div>

                    {/* Type */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Type</label>
                        <select
                            {...formik.getFieldProps("type")}
                            className={`${handleClasses("type")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        >
                            <option value="">Select Type</option>
                            <option value="1 BHK">1 BHK</option>
                            <option value="2 BHK">2 BHK</option>
                        </select>
                        {formik.touched.type && formik.errors.type && <p className="text-xs text-red-500 mt-1">{formik.errors.type}</p>}
                    </div>

                    {/* Move In Date */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Move In Date</label>
                        <input
                            {...formik.getFieldProps("moveindate")}
                            type="date"
                            className={`${handleClasses("moveindate")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.moveindate && formik.errors.moveindate && <p className="text-xs text-red-500 mt-1">{formik.errors.moveindate}</p>}
                    </div>

                    {/* Move Out Date */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Move Out Date</label>
                        <input
                            {...formik.getFieldProps("moveoutdate")}
                            type="date"
                            className={`${handleClasses("moveoutdate")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.moveoutdate && formik.errors.moveoutdate && <p className="text-xs text-red-500 mt-1">{formik.errors.moveoutdate}</p>}
                    </div>

                    {/* Payment Amount */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Payment Amount</label>
                        <input
                            {...formik.getFieldProps("paymentAmount")}
                            className={`${handleClasses("paymentAmount")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.paymentAmount && formik.errors.paymentAmount && <p className="text-xs text-red-500 mt-1">{formik.errors.paymentAmount}</p>}
                    </div>

                    {/* Maintenance Amount */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Maintenance Amount</label>
                        <input
                            {...formik.getFieldProps("maintenanceAmount")}
                            className={`${handleClasses("maintenanceAmount")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.maintenanceAmount && formik.errors.maintenanceAmount && <p className="text-xs text-red-500 mt-1">{formik.errors.maintenanceAmount}</p>}
                    </div>

                    {/* Payment Date */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Payment Date</label>
                        <input
                            {...formik.getFieldProps("paymentDate")}
                            type="date"
                            className={`${handleClasses("paymentDate")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.paymentDate && formik.errors.paymentDate && <p className="text-xs text-red-500 mt-1">{formik.errors.paymentDate}</p>}
                    </div>

                    {/* Payment Status */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Payment Status</label>
                        <select
                            {...formik.getFieldProps("paymentStatus")}
                            className={`${handleClasses("paymentStatus")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        >
                            <option value="">Select Status</option>
                            <option value="Paid">Paid</option>
                            <option value="Pending">Pending</option>
                            <option value="Overdue">Overdue</option>
                        </select>
                        {formik.touched.paymentStatus && formik.errors.paymentStatus && <p className="text-xs text-red-500 mt-1">{formik.errors.paymentStatus}</p>}
                    </div>

                    {/* Date */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Date</label>
                        <input
                            {...formik.getFieldProps("date")}
                            type="date"
                            className={`${handleClasses("date")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.date && formik.errors.date && <p className="text-xs text-red-500 mt-1">{formik.errors.date}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block font-medium text-gray-800 mb-1">Password</label>
                        <input
                            {...formik.getFieldProps("password")}
                            type="password"
                            placeholder="••••••••"
                            className={`${handleClasses("password")} w-full px-3 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400`}
                        />
                        {formik.touched.password && formik.errors.password && <p className="text-xs text-red-500 mt-1">{formik.errors.password}</p>}
                    </div>

                    {/* Submit Button - Full Width */}
                    <div className="col-span-1 md:col-span-3 mt-4">
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg shadow-md transition"
                        >
                            Sign Up
                        </button>
                    </div>

                    {/* Login Link */}
                    <div className="col-span-1 md:col-span-3 text-center text-sm text-gray-600 mt-2">
                        Already have an account?{" "}
                        <a
                            href="/societyAdmin/tenantLogin"
                            className="text-indigo-600 hover:underline font-semibold"
                        >
                            Login
                        </a>
                    </div>
                </form>
            </div>
        </div>

    )
}

export default TenantRegister


