
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import * as yup from "yup"
import { useFormik } from 'formik'
import clsx from 'clsx'
import { useAddNoticeMutation } from '../../../redux/apis/societyAdminApi'
import { toast } from 'react-toastify'
// import { toast } from 'react-toastify'

const AddNotice = () => {
    const navigate = useNavigate()
    const [addNotice, { isSuccess, isError, error }] = useAddNoticeMutation()

    const formik = useFormik({
        initialValues: {
            // name: "",
            title: "",
            description: "",
            date: "",
            expireDate: "",
            category: ""
        },
        validationSchema: yup.object({
            // name: yup.string().required("Enter name"),
            title: yup.string().required("Enter Title"),
            description: yup.string().required("Enter description"),
            date: yup.string().required("Enter date"),
            expireDate: yup.string().required("Select expireDate"),
            category: yup.string().required("Enter category"),
        }),
        onSubmit: (values, { resetForm }) => {
            addNotice(values)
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
            navigate("/societyAdmin/notice")
            toast.success("Admin Register Success...!")
        }
    }, [isSuccess])
    return (

        <div className="relative flex items-center justify-center bg-gradient-to-br from-indigo-400 via-blue-200 to-white p-6">

            {/* Background Image + Overlay */}
            <img
                src="https://i2.wp.com/mysocietyclub.com/blog/wp-content/uploads/2019/03/Building-2.jpg?fit=1920%2C1272&ssl=1"
                alt="Society"
                className="absolute inset-0 w-full h-full object-cover"
            />
            {/* <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div> */}

            {/* Notice Form */}
            <div className="relative w-full max-w-3xl rounded-3xl backdrop-blur-lg shadow-2xl ring-1 ring-gray-300 p-10">
                <h2 className="mb-10 text-center text-4xl font-extrabold text-blue-900 tracking-wide">
                    📝 Publish New Notice
                </h2>

                <form onSubmit={formik.handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Title */}
                        <div className="relative">
                            <input
                                {...formik.getFieldProps("title")}
                                type="text"
                                id="title"
                                className="peer w-full bg-white/60 backdrop-blur-sm px-4 pt-5 pb-2 text-sm text-gray-900 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder-transparent"
                                placeholder="Title"
                            />
                            <label
                                htmlFor="title"
                                className="absolute left-3 top-2 text-sm text-gray-700 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-blue-600"
                            >
                                Notice Title
                            </label>
                        </div>

                        {/* Start Date */}
                        <div className="relative">
                            <input
                                {...formik.getFieldProps("date")}
                                type="date"
                                id="date"
                                className="peer w-full bg-white/60 px-4 pt-5 pb-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                placeholder="Date"
                            />
                            <label
                                htmlFor="date"
                                className="absolute left-3 top-2 text-sm text-gray-700 transition-all peer-focus:text-blue-600"
                            >
                                Start Date
                            </label>
                        </div>

                        {/* Expiry Date */}
                        <div className="relative">
                            <input
                                {...formik.getFieldProps("expireDate")}
                                type="date"
                                id="expireDate"
                                className="peer w-full bg-white/60 px-4 pt-5 pb-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                placeholder="Expire Date"
                            />
                            <label
                                htmlFor="expireDate"
                                className="absolute left-3 top-2 text-sm text-gray-700 transition-all peer-focus:text-blue-600"
                            >
                                Expiry Date
                            </label>
                        </div>

                        {/* Category */}
                        <div className="relative">
                            <select
                                {...formik.getFieldProps("category")}
                                id="category"
                                className="w-full bg-white/60 px-4 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400"
                            >
                                <option value="">Choose Category</option>
                                <option value="general">General</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="event">Event</option>
                                <option value="emergency">Emergency</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2">
                            <label className="block mb-2 text-sm font-semibold text-gray-700">Description</label>
                            <textarea
                                {...formik.getFieldProps("description")}
                                rows={5}
                                placeholder="Enter full notice details..."
                                className="w-full bg-white/60 px-4 py-3 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 resize-none"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-2xl hover:scale-[1.02] active:scale-95"
                        >
                            🚀 Publish Notice
                        </button>
                    </div>
                </form>
            </div>
        </div>



    )
}

export default AddNotice
