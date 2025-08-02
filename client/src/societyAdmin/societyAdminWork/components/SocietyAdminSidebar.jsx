import { BellIcon, CreditCardIcon, HomeIcon, LogOutIcon, UserIcon, FileTextIcon, UsersIcon, UserCircleIcon, MegaphoneIcon, MessageCircleIcon } from 'lucide-react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSocietyadminLogoutMutation } from '../../../redux/apis/authApi'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

const SocietyAdminSidebar = () => {
    const navigate = useNavigate()
    const [logout, { isSuccess, isLoading, isError }] = useSocietyadminLogoutMutation()

    useEffect(() => {
        if (isSuccess) {
            navigate("/")
            toast.success("Admin Logout Succes...!")
        }
    })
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
                        to="/societyAdmin"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <HomeIcon size={18} />
                        Dashboard
                    </Link>
                    <Link
                        to="/societyAdmin/complaint"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <MessageCircleIcon size={18} />
                        Complaints
                    </Link>
                    <Link
                        to="/societyAdmin/payment"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <CreditCardIcon size={18} />
                        Payments
                    </Link>
                    <Link
                        to="/societyAdmin/notice"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <MegaphoneIcon size={18} />
                        Notice
                    </Link>
                    <Link
                        to="/societyAdmin/profile"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <UserCircleIcon size={18} />
                        Profile
                    </Link>
                    <Link
                        to="/societyAdmin/visitor"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <UsersIcon size={18} />
                        Visitors
                    </Link>
                    <Link
                        to="/societyAdmin/reports"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <FileTextIcon size={18} />
                        Report
                    </Link>
                    <Link
                        to="/societyAdmin/securityRegister"
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                        <FileTextIcon size={18} />
                        SecurityGaurd
                    </Link>
                    <Link
                        onClick={() => logout()}
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-100 dark:hover:bg-red-700 hover:text-red-600 dark:hover:text-white rounded-lg"
                    >
                        <LogOutIcon size={18} />
                        Logout
                    </Link>
                </nav>
            </aside>
        </div>
    )
}

export default SocietyAdminSidebar
