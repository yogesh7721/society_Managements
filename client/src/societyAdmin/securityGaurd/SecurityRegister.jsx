import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSecurityRegisterMutation } from '../../redux/apis/securityApi'


const SecurityRegister = () => {
    const navigate = useNavigate();
    const [securityRegister, { isSuccess, isError, error }] = useSecurityRegisterMutation();

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            mobile: "",
            shift: "",
            password: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter name"),
            email: yup.string().required("Enter email"),
            mobile: yup.string().required("Enter mobile"),
            shift: yup.string().required("Enter shift"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: (values, { resetForm }) => {
            securityRegister(values)
            resetForm()
        }
    })

    useEffect(() => {
        if (isSuccess) {
            toast.success("security gaurd Register success..!")
            navigate("/societyAdmin/securityLogin")
        }
    }, [isSuccess])

    useEffect(() => {
        if (isError, error) {
            toast.error(error?.data?.message || "Registration failed");
        }
    }, [isError, error]);

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center px-4 py-12"
            style={{
                backgroundImage: "url('https://www.cubeonebiz.com/blog/wp-content/uploads/2023/11/onebiz-Society-Setup-and-Success-Your-Complete-Guide-to-Housing-Society-Management.jpg')",
            }}
        >
            <div
                className="min-h-screen flex items-center justify-center bg-cover bg-center px-4 py-12"
                style={{
                    backgroundImage: "url('your-image-url')"
                }}
            ></div>

            <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-xl shadow-xl p-6 border border-gray-200 animate-fade-in">
                <h2 className="text-2xl font-bold text-center text-blue-800 mb-6 drop-shadow-md">
                    🛡️ Guard Registration
                </h2>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div className="flex justify-between">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-full rounded-md border p-2 text-sm focus:outline-none focus:ring-2 ${formik.touched.name && formik.errors.name
                                    ? "border-red-500 ring-red-200"
                                    : "border-gray-300 focus:ring-blue-400"
                                    }`}
                                placeholder="Enter full name"
                            />
                            {formik.touched.name && formik.errors.name && (
                                <p className="text-xs text-red-500 mt-1">{formik.errors.name}</p>
                            )}
                        </div>
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-full rounded-md border p-2 text-sm focus:outline-none focus:ring-2 ${formik.touched.email && formik.errors.email
                                    ? "border-red-500 ring-red-200"
                                    : "border-gray-300 focus:ring-blue-400"
                                    }`}
                                placeholder="Enter email"
                            />
                            {formik.touched.email && formik.errors.email && (
                                <p className="text-xs text-red-500 mt-1">{formik.errors.email}</p>
                            )}
                        </div>
                    </div>

                    {/* Mobile */}
                    <div className="flex justify-between">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                            <input
                                type="text"
                                name="mobile"
                                value={formik.values.mobile}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-full rounded-md border p-2 text-sm focus:outline-none focus:ring-2 ${formik.touched.mobile && formik.errors.mobile
                                    ? "border-red-500 ring-red-200"
                                    : "border-gray-300 focus:ring-blue-400"
                                    }`}
                                placeholder="10-digit number"
                            />
                            {formik.touched.mobile && formik.errors.mobile && (
                                <p className="text-xs text-red-500 mt-1">{formik.errors.mobile}</p>
                            )}
                        </div>

                        {/* Shift */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Shift</label>
                            <select
                                name="shift"
                                value={formik.values.shift}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-50 rounded-md border p-2 text-sm  focus:outline-none focus:ring-2 ${formik.touched.shift && formik.errors.shift
                                    ? "border-red-500 ring-red-200"
                                    : "border-gray-300 focus:ring-blue-400"
                                    }`}
                            >
                                <option value="">Select shift</option>
                                <option value="morning">morning</option>
                                <option value="afternoon">afternoon</option>
                                <option value="night">night</option>
                            </select>
                            {formik.touched.shift && formik.errors.shift && (
                                <p className="text-xs text-red-500 mt-1">{formik.errors.shift}</p>
                            )}
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={`w-full rounded-md border p-2 text-sm focus:outline-none focus:ring-2 ${formik.touched.password && formik.errors.password
                                ? "border-red-500 ring-red-200"
                                : "border-gray-300 focus:ring-blue-400"
                                }`}
                            placeholder="Minimum 6 characters"
                        />
                        {formik.touched.password && formik.errors.password && (
                            <p className="text-xs text-red-500 mt-1">{formik.errors.password}</p>
                        )}
                    </div>

                    {/* Submit */}
                    <div>
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2 rounded-md text-sm shadow transition"
                        >
                            Register Guard
                        </button>
                        <div className="flex gap-3" >
                            <p>  Already have an account ?</p>
                            <a className="text-blue-700" href="/societyAdmin/securityLogin"> Sign In</a>
                        </div>
                    </div>
                </form>
            </div>
        </div >
    );
};

export default SecurityRegister;


