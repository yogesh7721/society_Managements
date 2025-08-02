import { BellIcon, CreditCardIcon, FileTextIcon, HomeIcon, LogOutIcon, MegaphoneIcon, MessageCircleIcon, UserCircleIcon, UserIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const AdminSidebar = () => {
    return (
        <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-gray-800 shadow-md">
                <div className="p-6 flex flex-col items-center border-b border-gray-200 dark:border-gray-700">
                    <img
                        src="https://i.pravatar.cc/150?img=32"
                        alt="Profile"
                        className="w-20 h-20 rounded-full mb-2 object-cover"
                    />
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                        John Doe
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Resident, A-202
                    </p>
                </div>

                <nav className="mt-6 space-y-2 px-4">
                    <Link
                        to="/dash/adminDashboard"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <HomeIcon size={18} />
                        Dashboard
                    </Link>
                    <Link
                        to="/dash/users"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <UserCircleIcon size={18} />
                        Tenant
                    </Link>
                    <Link
                        to="/dash/complaints"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <MessageCircleIcon size={18} />
                        Complaints
                    </Link>
                    <Link
                        to="/dash/payment"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <CreditCardIcon size={18} />
                        Payments
                    </Link>
                    <Link
                        to="/dash/notice"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <MegaphoneIcon size={18} />
                        Notice
                    </Link>
                    <Link
                        to="/dash/profile"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <UserCircleIcon size={18} />
                        Profile
                    </Link>
                    <Link
                        to="/dash/visitors"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <UserIcon size={18} />
                        Visitors
                    </Link>
                    <Link
                        to="/dash/report"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <FileTextIcon size={18} />
                        Report
                    </Link>
                    <a
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-100 dark:hover:bg-red-700 hover:text-red-600 dark:hover:text-white rounded-lg"
                    >
                        <LogOutIcon size={18} />
                        Logout
                    </a>
                </nav>
            </aside>
        </div>
    )
}

export default AdminSidebar
