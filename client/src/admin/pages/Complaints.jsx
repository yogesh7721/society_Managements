
import React, { useState } from 'react';
import { AlertCircle, Filter, Plus, Search, Clock, X, } from 'lucide-react';
import { useGetAllComplaintQuery } from '../../redux/apis/societyAdminApi';

const ComplaintPage = () => {
    const { data: complaint } = useGetAllComplaintQuery()

    const [showForm, setShowForm] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     const form = e.target;
    //     const newComplaint = {
    //         id: complaints.length + 1,
    //         name: form.name.value,
    //         title: form.title.value,
    //         description: form.description.value,
    //         date: new Date().toISOString().split('T')[0],
    //         status: 'Pending',
    //         priority: form.priority.value,
    //     };
    //     setComplaints([newComplaint, ...complaints]);
    //     setShowForm(false);
    //     form.reset();
    // };

    // const filteredComplaints = complaints.filter((c) => {
    //     const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase());
    //     const matchesStatus =
    //         filterStatus === 'all' || c.status.toLowerCase() === filterStatus.toLowerCase();
    //     return matchesSearch && matchesStatus;
    // });

    return (
        <div className="p-6  mx-auto">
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
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                                <option value="rejected">Rejected</option>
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
                    {/* Close Button */}
                    <button
                        onClick={() => setShowForm(false)}
                        className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
                    >
                        <X size={20} />
                    </button>

                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Raise a Complaint</h2>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="text-sm font-bold text-gray-700">Name</label>
                            <input
                                name="name"
                                type="text"
                                placeholder="Your Name"
                                className="w-full border rounded px-3 py-2"
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">Flat Number</label>
                            <select
                                name="flatNumber"
                                className="w-full text-sm py-1 px-2 h-10 border rounded"
                                required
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
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700">Role</label>
                            <select
                                name="flatNumber"
                                className="w-full text-sm py-1 px-2 h-10 border rounded"
                                required
                            >
                                <option value="">Role</option>
                                <option value="101 Block A">Admin</option>
                                <option value="102 Block A">Society Admin</option>

                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-bold text-gray-700">Title</label>
                            <input
                                name="title"
                                type="text"
                                placeholder="Complaint Title"
                                className="w-full border rounded px-3 py-2"
                                required
                            />
                        </div>
                        <div>
                            <label className="text-sm font-bold text-gray-700">Description</label>
                            <textarea
                                name="description"
                                placeholder="Description"
                                rows={3}
                                className="w-full border rounded px-3 py-2"
                                required
                            />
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
                            <th className="px-4 py-3">FlatNumber</th>
                            <th className="px-4 py-3">Title</th>
                            <th className="px-4 py-3">Description</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {complaint?.map((c, b) => (
                            <tr key={c.id} className="border-t border-gray-200">
                                <td className="px-4 py-3 text-sm">{b + 1}</td>
                                <td className="px-4 py-3 text-sm">{c?.tenantId?.name}</td>
                                <td className="px-4 py-3 text-sm">{c?.tenantId?.flatNumber}</td>
                                <td className="px-4 py-3 text-sm">{c.title}</td>
                                <td className="px-4 py-3 text-sm">{c?.description}</td>
                                <td className="px-4 py-3 text-sm">{c?.tenantId?.date}</td>
                                {/* <td className="px-4 py-3 text-sm">{c?.date}</td> */}
                                <td className="px-4 py-3 text-sm">
                                    <span
                                        className={`px-2 py-1 rounded text-xs font-semibold ${c.status === 'Pending'
                                            ? 'bg-yellow-100 text-yellow-600'
                                            : 'bg-green-100 text-green-600'
                                            }`}
                                    >
                                        {c.status}
                                    </span>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ComplaintPage;
