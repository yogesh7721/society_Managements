import { Bell, Filter, Search } from 'lucide-react';
import React, { useState } from 'react';
import { useGetAllNoticeQuery } from '../../../redux/apis/adminApi';
import { useNavigate } from 'react-router-dom';

const Notice = () => {
    const navigate = useNavigate()
    const { data: notices, isLoading, isError } = useGetAllNoticeQuery();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    // Filter notices based on search & category
    const filteredNotices = (notices || []).filter((notice) => {
        const matchesSearch = notice?.description?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || notice?.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="animate-fade-in">
            {/* Top Bar */}
            <div className="bg-white shadow-2xl shadow-green-300 rounded-xl p-6 mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <Bell size={26} className="text-green-600" />
                        <h1 className="text-3xl font-bold text-gray-800">Notice Board</h1>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        {/* Search Input */}
                        <div className="relative w-full sm:w-64">
                            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search notices..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                            />
                        </div>

                        {/* Category Dropdown */}
                        <div className="relative w-full sm:w-52">
                            <Filter size={18} className="absolute left-3 top-2.5 text-gray-400" />
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                            >
                                <option value="all">All Categories</option>
                                <option value="general">General</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="event">Event</option>
                                <option value="emergency">Emergency</option>
                            </select>
                        </div>

                        <button
                            onClick={() => navigate("/societyAdmin/addNotice")}
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition"
                        >
                            + Add Notice
                        </button>
                    </div>
                </div>
            </div>

            {/* Loading / Error States */}
            {isLoading && <p className="text-center text-gray-500">Loading notices...</p>}
            {isError && <p className="text-center text-red-500">Failed to load notices.</p>}

            {/* Notices */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                {filteredNotices.length === 0 && !isLoading && (
                    <p className="text-center text-gray-500 col-span-full">No matching notices found.</p>
                )}

                {filteredNotices.map((notice, i) => {
                    const isExpired = new Date(notice.expireDate) < new Date();

                    return (
                        <div
                            key={notice._id || i}
                            className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 transition-transform hover:-translate-y-1 hover:shadow-green-300 duration-300"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <h2 className="text-xl font-bold text-gray-900">{notice.title}</h2>
                                <span
                                    className={`text-xs font-medium px-3 py-1 rounded-full text-white ${isExpired ? "bg-red-500" : "bg-green-500"
                                        }`}
                                >
                                    {notice.category} {isExpired ? " - Expired" : ""}
                                </span>
                            </div>

                            <p className="text-gray-600 mb-2 text-sm font-semibold">
                                Category: <span className="text-black">{notice.category}</span>
                            </p>

                            <p className="text-gray-700 text-base mb-4 leading-relaxed">{notice.description}</p>

                            <div className="text-sm text-gray-600 space-y-1 mt-2">
                                <p>
                                    <span className="font-medium text-gray-800">Created on:</span>{" "}
                                    {new Date(notice.date).toLocaleDateString()}
                                </p>
                                <p>
                                    <span className="font-medium text-gray-800">Expires on:</span>{" "}
                                    {new Date(notice.expireDate).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

    );
};

export default Notice;
