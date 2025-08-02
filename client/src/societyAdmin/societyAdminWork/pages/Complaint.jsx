

import React, { useState } from 'react';
import { AlertCircle, Filter, Plus, Search, X } from 'lucide-react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useGetAllComplaintQuery, useUpdateStatusMutation } from '../../../redux/apis/societyAdminApi';
import { useEffect } from 'react';

const Complaint = () => {
    const { data, refetch } = useGetAllComplaintQuery();
    const [showForm, setShowForm] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');
    const [updatStatus, { isSuccess }] = useUpdateStatusMutation()

    const [searchTerm, setSearchTerm] = useState('');

    const formik = useFormik({
        initialValues: {
            name: '',
            date: '',
            title: '',
            flatNumber: '',
            description: '',
        },
        validationSchema: yup.object({
            name: yup.string().required('Name is required'),
            date: yup.string().required('Date is required'),
            flatNumber: yup.string().required('Flat Number is required'),
            title: yup.string().required('Title is required'),
            description: yup.string().required('Description is required'),
        }),
        onSubmit: (values, { resetForm }) => {
            console.log('Submitted:', values);
            resetForm();
        },
    });

    // Apply filtering & searching
    const filteredData = data?.filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || item.status.toLowerCase() === filterStatus.toLowerCase();
        return matchesSearch && matchesStatus;
    });

    useEffect(() => {
        if (isSuccess) {
            refetch()
        }
    }, [isSuccess])

    return (
        <div className="p-6 mx-auto">
            {/* Header */}

            <div className="bg-white rounded-lg p-6 mb-6 shadow-xl shadow-green-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center">
                        <AlertCircle size={24} className="text-gray-700 mr-3" />
                        <h1 className="text-2xl font-bold text-gray-900">Complaints</h1>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative">
                            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search complaints..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="form-input pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md"
                            />
                        </div>
                        <div className="relative">
                            <Filter size={18} className="absolute left-3 top-2.5 text-gray-400" />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="form-input pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md"
                            >
                                <option value="all">All Statuses</option>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>
                        <button
                            onClick={() => setShowForm(true)}
                            className="bg-blue-600 text-white px-4 py-2 rounded flex items-center hover:bg-blue-700"
                        >
                            <Plus size={18} className="mr-1" /> New Complaint
                        </button>
                    </div>
                </div>
            </div>

            {/* Complaint Form */}
            {showForm && (
                <div className="bg-white rounded-lg shadow-2xl shadow-green-300 p-6 mb-8 relative">
                    <button
                        onClick={() => setShowForm(false)}
                        className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
                    >
                        <X size={20} />
                    </button>

                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Raise a Complaint</h2>
                    <form className="space-y-4" onSubmit={formik.handleSubmit}>
                        <div>
                            <label className="text-sm font-bold text-gray-700">Name</label>
                            <input
                                name="name"
                                type="text"
                                placeholder="Your Name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full border rounded px-3 py-2"
                            />
                            {formik.touched.name && formik.errors.name && (
                                <p className="text-red-600 text-sm">{formik.errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">Flat Number</label>
                            <select
                                name="flatNumber"
                                value={formik.values.flatNumber}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full text-sm py-1 px-2 h-10 border rounded"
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
                            {formik.touched.flatNumber && formik.errors.flatNumber && (
                                <p className="text-red-600 text-sm">{formik.errors.flatNumber}</p>
                            )}
                        </div>

                        <div>
                            <label className="text-sm font-bold text-gray-700">Title</label>
                            <input
                                name="title"
                                type="text"
                                placeholder="Complaint Title"
                                value={formik.values.title}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full border rounded px-3 py-2"
                            />
                            {formik.touched.title && formik.errors.title && (
                                <p className="text-red-600 text-sm">{formik.errors.title}</p>
                            )}
                        </div>

                        <div>
                            <label className="text-sm font-bold text-gray-700">Date</label>
                            <input
                                name="date"
                                type="date"
                                value={formik.values.date}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full border rounded px-3 py-2"
                            />
                            {formik.touched.date && formik.errors.date && (
                                <p className="text-red-600 text-sm">{formik.errors.date}</p>
                            )}
                        </div>

                        <div>
                            <label className="text-sm font-bold text-gray-700">Description</label>
                            <textarea
                                name="description"
                                rows={3}
                                placeholder="Complaint description"
                                value={formik.values.description}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full border rounded px-3 py-2"
                            />
                            {formik.touched.description && formik.errors.description && (
                                <p className="text-red-600 text-sm">{formik.errors.description}</p>
                            )}
                        </div>

                        <div>
                            <label className="text-sm font-bold text-gray-700">Status</label>
                            <select
                                name="status"
                                value={formik.values.status}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full text-sm py-1 px-2 h-10 border rounded"
                            >
                                <option value="">Choose Status</option>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                            {formik.touched.status && formik.errors.status && (
                                <p className="text-red-600 text-sm">{formik.errors.status}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                        >
                            Submit
                        </button>
                    </form>
                </div>
            )}

            {/* Complaint Table */}
            <div className="overflow-x-auto mt-6">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                    <thead>
                        <tr className="bg-gray-100 text-left text-sm text-black">
                            <th className="px-4 py-3">ID</th>
                            <th className="px-4 py-3">Name</th>
                            <th className="px-4 py-3">Flat Number</th>
                            <th className="px-4 py-3">Title</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3">Description</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData?.map((item, index) => (
                            <tr key={item.id} className="border-t border-gray-200">
                                <td className="px-4 py-3 text-sm">{index + 1}</td>
                                <td className="px-4 py-3 text-sm">{item?.tenantId?.name}</td>
                                <td className="px-4 py-3 text-sm">{item?.tenantId?.flatNumber}</td>
                                <td className="px-4 py-3 text-sm">{item.title}</td>
                                <td className="px-4 py-3 text-sm">{item?.tenantId?.date}</td>
                                <td className="px-4 py-3 text-sm">{item.description}</td>
                                <td className="px-4 py-3 text-sm">{item?.tenantId?.role}</td>
                                <td className="px-4 py-3 text-sm">
                                    <span className={`px-2 py-1 rounded text-xs font-semibold ${item.status === 'Pending'
                                        ? 'bg-yellow-100 text-yellow-800'
                                        : item.status === 'Processing'
                                            ? 'bg-green-100 text-green-800'
                                            : item.status === 'Complete'
                                                ? 'bg-blue-100 text-blue-800'
                                                : item.status === 'Rejected'
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="px-2 py-3 text-sm text-blue-600">
                                    <div className="flex items-center gap-2 divide-x divide-gray-300">
                                        <button
                                            onClick={() => updatStatus({ id: item._id, status: "Complete" })}
                                            className="bg-green-200 text-black text-xs py-1 px-2 rounded-l"
                                        >
                                            Complete
                                        </button>
                                        <button
                                            onClick={() => updatStatus({ id: item._id, status: "Processing" })}
                                            className="bg-yellow-200 text-black text-xs py-1 px-2"
                                        >
                                            Processing
                                        </button>
                                        <button
                                            onClick={() => updatStatus({ id: item._id, status: "Rejected" })}
                                            className="bg-red-200 text-black text-xs py-1 px-2 rounded-r"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                </td>


                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Complaint;
