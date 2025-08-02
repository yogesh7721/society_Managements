import { CreditCard, Filter, Search } from 'lucide-react'
import React from 'react'
import { useGetAllPaymentQuery } from '../../redux/apis/societyAdminApi'

const Payment = () => {
    const { data } = useGetAllPaymentQuery()
    return <>
        <div className="animate-fade-in">
            <div className="bg-white rounded-lg p-6 shadow-2xl shadow-green-300 mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center">
                        <CreditCard size={24} className="text-gray-700 mr-3" />
                        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* Search */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search size={18} className="text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search payments..."
                                // value={searchTerm}
                                // onChange={(e) => setSearchTerm(e.target.value)}
                                className="form-input pl-10 pr-4 py-2 w-full"
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Filter size={18} className="text-gray-400" />
                            </div>
                            <select
                                // value={filterStatus}
                                // onChange={(e) => setFilterStatus(e.target.value)}
                                className="form-input pl-10 pr-4 py-2 w-full appearance-none"
                            >
                                <option value="all">All Statuses</option>
                                <option value="paid">Paid</option>
                                <option value="pending">Pending</option>
                            </select>
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Filter size={18} className="text-gray-400" />
                            </div>
                            <select
                                // value={filterCategory}
                                // onChange={(e) => setFilterCategory(e.target.value)}
                                className="form-input pl-10 pr-4 py-2 w-full appearance-none"
                            >
                                <option value="all">All Categories</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="water">Water</option>
                                <option value="electricity">Electricity</option>
                                <option value="security">Security</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        {/* Create New Button (Admin only) */}
                        {/* {isAdmin && (
                            <button
                                onClick={openCreateModal}
                                className="btn btn-primary flex items-center"
                            >
                                <Plus size={18} className="mr-1" />
                                New Payment
                            </button>
                        )} */}
                    </div>
                </div>
            </div>

            {/* ......... */}
            <div className='flex justify-around '>
                <div className='w-100 bg-white shadow-lg shadow-green-300 rounded-2xl p-6 border-gray-200 '>
                    <h2 className='text-sm font-semibold p-1 text-gray-600'>MaintanceAmount</h2>
                    <p className='text-2xl font-bold p-1'> ₹{data?.reduce((acc, item) => acc + Number(item.maintenanceAmount), 0)}</p>
                    <p className=' text-gray-600'>All Maintance Payments</p>
                </div>
                <div className='w-100 bg-white shadow-lg shadow-green-300 rounded-2xl p-6 border-gray-200 '>
                    <h2 className='text-sm font-semibold text-gray-600  p-1'>Total Paid Amount</h2>
                    <p className='text-2xl font-bold  p-1'>₹{data?.reduce((acc, item) => acc + Number(item.paymentAmount), 0)}</p>
                    <p className=' text-gray-600'>All Complete Payments</p>
                </div>
                <div className='w-100 bg-white shadow-lg shadow-green-300 rounded-2xl p-6  border-gray-200 '>
                    <h2 className='text-sm font-semibold  text-gray-600  p-1'>Over Due</h2>
                    <p className='text-2xl font-bold  p-1'>₹12,000</p>
                    <p className=' text-gray-600'> Payment past due date</p>
                </div>
            </div>

            {/* ..... */}

            <div className="overflow-x-auto pt-5">
                <table className="w-full text-left table-auto border-collapse shadow-sm">
                    <thead className="bg-blue-100 text-blue-700 uppercase text-sm tracking-wider">
                        <tr className="text-center">
                            <th className="px-4 py-3">#</th>
                            <th className="px-4 py-3">Tenant</th>
                            <th className="px-4 py-3">Flat</th>
                            <th className="px-4 py-3 text-right">Maintenance Amount (₹)</th>
                            <th className="px-4 py-3 text-right">Amount (₹)</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3">Payment Date</th>
                            <th className="px-4 py-3 text-center">Status</th>
                            <th className="px-4 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.map((item, index) => (
                            <tr
                                key={item._id || index}
                                className="border-b hover:bg-blue-50 transition-colors duration-200 text-center"
                            >
                                <td className="px-4 py-3">{index + 1}</td>
                                <td className="px-4 py-3 font-medium">{item.name}</td>
                                <td className="px-4 py-3">{item.flatNumber}</td>
                                <td className="px-4 py-3 font-semibold text-green-600 text-right">
                                    ₹{item.maintenanceAmount}
                                </td>
                                <td className="px-4 py-3 font-semibold text-green-600 text-right">
                                    ₹{item.paymentAmount}
                                </td>
                                <td className="px-4 py-3">{item.date}</td>
                                <td className="px-4 py-3 text-center">
                                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                                        {item.paymentDate}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <span
                                        className={`text-xs font-semibold px-3 py-1 rounded-full 
                                          ${item.paymentStatus === 'Paid'
                                                ? 'bg-green-500 text-white'
                                                : 'bg-red-500 text-white'}`}
                                    >
                                        {item.paymentStatus}
                                    </span>
                                </td>
                                <td className="text-center">
                                    <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>



        </div>
    </>
}

export default Payment
