import { AlertCircle, Bell, Clock, Filter, Search } from 'lucide-react';
import React, { useState } from 'react';
import { useGetAllNoticeQuery } from '../../redux/apis/adminApi';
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
            <div className="bg-white shadow-2xl shadow-green-300 rounded-lg p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center">
                        <Bell size={24} className="text-gray-700 mr-3" />
                        <h1 className="text-2xl font-bold text-gray-900">Notice</h1>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* Search Input */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search size={18} className="text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search notices..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="form-input pl-10 pr-4 py-2 w-full border rounded-md"
                            />
                        </div>

                        {/* Category Dropdown */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Filter size={18} className="text-gray-400" />
                            </div>
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="form-input pl-10 pr-4 py-2 w-full border rounded-md appearance-none"
                            >
                                <option value="all">All Categories</option>
                                <option value="general">General</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="event">Event</option>
                                <option value="emergency">Emergency</option>
                            </select>
                        </div>
                        <button onClick={() => navigate("/societyAdmin/addNotice")} className='bg-green-500 rounded-sm  p-1 text-white'>Add Notice</button>

                    </div>
                </div>
            </div>

            {/* Loading / Error States */}
            {isLoading && <p className="text-center text-gray-500">Loading notices...</p>}
            {isError && <p className="text-center text-red-500">Failed to load notices.</p>}

            {/* Notices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredNotices.length === 0 && !isLoading && (
                    <p className="col-span-full text-center text-gray-500">
                        No matching notices found.
                    </p>
                )}

                {filteredNotices.map((notice, i) => {
                    const isExpired = new Date(notice.expireDate) < new Date();

                    return (
                        <div
                            key={notice._id || i}
                            className="bg-white border border-gray-200 shadow-md rounded-xl p-4 hover:shadow-lg transition-all duration-300 relative"
                        >
                            {/* Expiry Status */}
                            <div className="absolute top-3 right-3">
                                <span
                                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isExpired ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                                        }`}
                                >
                                    <AlertCircle className="w-4 h-4" />
                                    {isExpired ? "Expired" : "Active"}
                                </span>
                            </div>

                            {/* Title */}
                            <h2 className="text-base font-semibold text-gray-800 mb-1 truncate">
                                {notice.title}
                            </h2>

                            {/* Category */}
                            <p className="text-xs text-indigo-600 font-medium bg-indigo-50 rounded px-2 py-0.5 inline-block mb-2">
                                {notice.category}
                            </p>

                            {/* Description */}
                            <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                                {notice.description}
                            </p>

                            {/* Dates */}
                            <div className="text-xs text-gray-500 space-y-1">
                                <p className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />{" "}
                                    Created: {new Date(notice.date).toLocaleDateString()}
                                </p>
                                <p className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />{" "}
                                    Expires: {new Date(notice.expireDate).toLocaleDateString()}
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


