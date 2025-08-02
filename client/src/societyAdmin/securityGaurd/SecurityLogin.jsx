import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { useSecurityLoginMutation } from "../../redux/apis/securityApi"; // Create this in your API slice
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SecurityLogin = () => {
    const [securityLogin, { isSuccess, isError, error, data }] = useSecurityLoginMutation();
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: yup.object({
            email: yup.string().email("Invalid email").required("Enter email"),
            password: yup.string().min(6, "Min 6 characters").required("Enter password"),
        }),
        onSubmit: (values) => {
            securityLogin(values);
        },
    });

    useEffect(() => {
        if (isSuccess) {
            toast.success(" Security Login successful!");
            navigate("/societyAdmin/securityHome");
        } else if (isError) {
            toast.error(error?.data?.message || "Login failed");
        }
    }, [isSuccess, isError, error, navigate]);

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center px-4 py-12"
            style={{
                backgroundImage:
                    "url('https://i2.wp.com/mysocietyclub.com/blog/wp-content/uploads/2019/03/Building-2.jpg?fit=1920%2C1272&ssl=1')",
            }}
        >
            <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-xl shadow-2xl p-10 border border-gray-200 animate-fade-in">
                <h2 className="text-4xl font-extrabold text-center text-blue-800 mb-8 drop-shadow-md">
                    🛡️ Guard Login
                </h2>

                <form onSubmit={formik.handleSubmit} className="space-y-6">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={`w-full rounded-lg border p-3 focus:outline-none focus:ring-2 ${formik.touched.email && formik.errors.email
                                ? "border-red-500 ring-red-200"
                                : "border-gray-300 focus:ring-blue-400"
                                }`}
                            placeholder="example@mail.com"
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-sm text-red-500 mt-1">{formik.errors.email}</p>
                        )}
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
                            className={`w-full rounded-lg border p-3 focus:outline-none focus:ring-2 ${formik.touched.password && formik.errors.password
                                ? "border-red-500 ring-red-200"
                                : "border-gray-300 focus:ring-blue-400"
                                }`}
                            placeholder="Enter password"
                        />
                        {formik.touched.password && formik.errors.password && (
                            <p className="text-sm text-red-500 mt-1">{formik.errors.password}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2 rounded-lg shadow-md transition"
                        >
                            Login
                        </button>
                        <div className="flex gap-3" >
                            <p>  Already have an account ?</p>
                            <a className="text-blue-700" href="/societyAdmin/securityRegister">Sign up</a>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SecurityLogin;
