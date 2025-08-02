import React, { useEffect } from 'react'
import { useAdminLogoutMutation } from '../../redux/apis/authApi'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate()
    const [logout, { isSuccess, isLoading, isError }] = useAdminLogoutMutation()

    useEffect(() => {
        if (isSuccess) {
            navigate("/")
            toast.success("Admin Logout Succes...!")
        }
    })
    return (
        <div>
            <header className="bg-white dark:bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-indigo-600">SocietyMaintenance</h1>
                    <nav className="space-x-6 text-sm font-medium  ">
                        <a href="/dash" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full"> Dashboard </a>
                        <a href="/dash/users" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Tenant </a>
                        <a href="/dash/profile" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Profile</a>
                        <a href="/dash/complaints" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Complaints</a>
                        <a href="/dash/payment" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Payments</a>
                        <a href="/dash/notice" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Notices</a>
                        <a href="/dash/register" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Tenant Login</a>
                        <a onClick={() => logout()} className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Logout</a>
                    </nav>
                </div>
            </header>
        </div>
    )
}

export default Navbar
