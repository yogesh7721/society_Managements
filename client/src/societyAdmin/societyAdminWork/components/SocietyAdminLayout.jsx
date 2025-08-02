import React from 'react'
import { Outlet } from 'react-router-dom'
import SocietyAdminNavbar from './SocietyAdminNavbar'
import SocietyAdminSidebar from './SocietyAdminSidebar'


const SocietyAdminLayout = () => {
    return (
        <div className='h-screen flex flex-col'>
            <div className='fixed top-0 left-0 right-0 z-50'>
                <SocietyAdminNavbar />
            </div>

            <div className='flex flex-1 pt-16'>
                {/* sidebar */}
                <div className='w-64 fixed top-16 left-0 bottom-0 z-40 bg-white border-r'>
                    <SocietyAdminSidebar />
                </div>

                {/* Main Content Area */}
                <main className='flex-1 ml-64 overflow-auto'>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default SocietyAdminLayout
