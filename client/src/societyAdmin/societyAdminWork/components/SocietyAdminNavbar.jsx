

import React, { useEffect } from 'react'
import { useSocietyadminLogoutMutation } from '../../../redux/apis/authApi'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { LogOut } from 'lucide-react'

const SocietyAdminNavbar = () => {
    const navigate = useNavigate()
    const [logout, { isSuccess, isError, isLoading, error }] = useSocietyadminLogoutMutation()

    useEffect(() => {
        if (isSuccess) {
            navigate("/")
            toast.success("SocietyAdmin Logout Success ...! ")
        }
    }, [isSuccess])
    return <>
        <div>
            <header className="bg-white dark:bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-indigo-600">SocietyAdminPanel</h1>
                    <nav className="space-x-6 text-sm font-medium  ">
                        <a href="/societyAdmin" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full"> Dashboard </a>
                        <a href="/societyAdmin/complaint" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Complaints</a>
                        <a href="/societyAdmin/payment" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Payments</a>
                        <a href="/societyAdmin/notice" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Notices</a>
                        <a href="/societyAdmin/tenantRegister" className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Tenant Register</a>
                        <a href='/societyAdmin/securityHome' className="relative text-black hover:text-indigo-600 before:absolute before:-bottom-1 before:left-0 before:h-0.5 before:w-0 before:bg-indigo-600 before:transition-all before:duration-300 hover:before:w-full">Security</a>
                        <a onClick={() => logout()} className="inline-flex items-center gap-1 rotate-270 text-black hover:text-indigo-600 cursor-pointer" >
                            <LogOut size={20} />
                        </a>
                    </nav>
                </div>
            </header>
        </div>
    </>
}

export default SocietyAdminNavbar
