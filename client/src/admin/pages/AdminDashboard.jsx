import React from "react";
import { UserIcon, CreditCardIcon, ArrowRight, Building, AlertCircle, Bell, CreditCard, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGetAllNoticeQuery, useGetAllTenantQuery } from "../../redux/apis/adminApi";
import { useGetAllComplaintQuery } from "../../redux/apis/societyAdminApi";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { data = [] } = useGetAllTenantQuery();
    const { data: notices, isLoading, isError } = useGetAllNoticeQuery();
    const { data: complaint } = useGetAllComplaintQuery();

    return (
        <div className="animate-fade-in p-4 sm:p-6 lg:p-8">
            {/* Welcome Box */}
            <div className="bg-white rounded-lg p-6 mb-6 shadow-lg shadow-green-300">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome!</h1>
                <p className="text-gray-600">
                    View your society information, raise complaints, and check notices from this dashboard.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {/* Total Residents */}
                <div
                    onClick={() => navigate("/dash/users")}
                    className="rounded-2xl overflow-hidden shadow-2xl shadow-amber-200 bg-white p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-semibold text-gray-900">Total Residents</h2>
                        <UserIcon size={22} />
                    </div>
                    <p className="text-gray-600 text-2xl font-bold">{data.length}</p>
                    <div className="mt-3 flex items-center text-sm text-black font-medium">
                        View details
                        <ArrowRight size={16} className="ml-1" />
                    </div>
                </div>

                {/* Active Complaints */}
                <div onClick={() => navigate("/dash/complaints")}
                    className="rounded-2xl overflow-hidden shadow-2xl shadow-amber-200 bg-white p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-semibold text-gray-900">Active Complaints</h2>
                    </div>
                    <p className="text-gray-600 text-2xl font-bold">
                        <div>
                            {complaint ? complaint.length : "Loadings..."}
                        </div>
                    </p>
                    <div className="mt-3 flex items-center text-sm text-black font-medium">
                        View details
                        <ArrowRight size={16} className="ml-1" />
                    </div>
                </div>

                {/* Recent Notice */}
                <div onClick={() => navigate("/dash/notice")} className="rounded-2xl overflow-hidden shadow-2xl shadow-amber-200 bg-white p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-semibold text-gray-900">Recent Notice</h2>
                        <UserIcon size={22} />
                    </div>
                    <p className="text-gray-600 text-2xl font-bold">
                        {!isLoading && !isError && Array.isArray(notices) ? notices.length : 0}
                    </p>
                    <div className="mt-3 flex items-center text-sm text-black font-medium">
                        View details
                        <ArrowRight size={16} className="ml-1" />
                    </div>
                </div>

                {/* Pending Payments */}
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-amber-200 bg-white p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-semibold text-gray-900">Pending Payments</h2>
                        <CreditCardIcon size={22} />
                    </div>
                    <p className="text-gray-600 text-2xl font-bold">0</p>
                    <div className="mt-3 flex items-center text-sm text-black font-medium">
                        View details
                        <ArrowRight size={16} className="ml-1" />
                    </div>
                </div>
            </div>

            {/* Society Overview */}
            <div className="bg-white rounded-lg p-6 shadow-lg mb-6 shadow-amber-200 hover:shadow transition-shadow">
                <div className="flex items-center mb-4">
                    <Building size={24} className="text-gray-700 mr-2" />
                    <h2 className="text-xl font-bold text-gray-900">Society Overview</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Floor Structure</h3>
                        <p className="text-gray-900">3 floors with 10 rooms each</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Total Rooms</h3>
                        <p className="text-gray-900">30 rooms</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Occupancy Rate</h3>
                        <p className="text-gray-900">
                            {Math.round((data.length / 30) * 100)}% ({data.length}/30 rooms)
                        </p>
                    </div>
                </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Links</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    <div onClick={() => navigate("/dash/complaints")} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center cursor-pointer">
                        <AlertCircle size={20} className="text-yellow-500 mr-3" />
                        <span className="font-medium">Raise a Complaint</span>
                    </div>

                    <div onClick={() => navigate("/dash/notice")} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center cursor-pointer">
                        <Bell size={20} className="text-blue-500 mr-3" />
                        <span className="font-medium">View Notices</span>
                    </div>

                    <div onClick={() => navigate("/dash/payment")} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center cursor-pointer">
                        <CreditCard size={20} className="text-purple-500 mr-3" />
                        <span className="font-medium">Payment Status</span>
                    </div>

                    <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center cursor-pointer">
                        <Users size={20} className="text-green-500 mr-3" />
                        <span className="font-medium">Resident Directory</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
