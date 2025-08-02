
import React from 'react'
import { UsersIcon } from 'lucide-react';
import { useGetAllTenantQuery } from '../../redux/apis/adminApi';

const Users = () => {
    const { data = [] } = useGetAllTenantQuery()
    return <>
        <div>
            <div className="bg-white rounded-xl shadow-md">
                <div className="bg-gray-100 px-6 py-4 ml-5 border-b font-semibold text-gray-700">
                    <div className="flex gap-5">
                        <p>All Floors</p>
                        <span>Floor 1</span>
                        <span>Floor 2</span>
                        <span>Floor 3</span>
                    </div>
                </div>

                <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Floor 1 - Tenant List</h3>

                    <div className="overflow-x-auto rounded-lg shadow ring-1 ring-gray-200">
                        <table className="min-w-full divide-y divide-gray-200 text-xs">
                            <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider">
                                <tr>
                                    {[
                                        '#', 'Name', 'Email', 'Flat No', 'Type', 'Gender',
                                        'Contact', 'MoveIn', 'MoveOut', 'Payment', 'Maintenance',
                                        'Status', 'Date', 'Action'
                                    ].map((head, idx) => (
                                        <th key={idx} className="px-3 py-2 text-left whitespace-nowrap">{head}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {data.map((item, i) => (
                                    <tr key={i} className="hover:bg-gray-50">
                                        <td className="px-3 py-2">{i + 1}</td>
                                        <td className="px-3 py-2 font-medium">{item.name}</td>
                                        <td className="px-3 py-2">{item.email}</td>
                                        {/* <td className="px-3 py-2">10{i + 1}</td> */}
                                        <td className="px-3 py-2">{item.flatNumber}</td>
                                        <td className="px-3 py-2">{item.type}</td>
                                        <td className="px-3 py-2">{item.gender}</td>
                                        <td className="px-3 py-2 whitespace-nowrap">{item.mobile}</td>
                                        <td className="px-3 py-2 whitespace-nowrap">{item.moveindate}</td>
                                        <td className="px-3 py-2 whitespace-nowrap">{item.moveoutdate}</td>
                                        <td className="px-3 py-2">₹{item.paymentAmount}</td>
                                        <td className="px-3 py-2">₹{item.maintenanceAmount}</td>
                                        <td className="px-3 py-2">
                                            <span className={`px-2 py-1 rounded-full text-white text-[10px] ${item.paymentStatus === 'Paid' ? 'bg-green-500' : 'bg-red-500'
                                                }`}>
                                                {item.paymentStatus}
                                            </span>
                                        </td>
                                        <td className="px-3 py-2">{item.date}</td>
                                        <td className="px-3 py-2 text-center">
                                            <UsersIcon size={18} className="text-blue-500 inline" />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>


                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Total Residents</h3>
                        <p className="text-2xl font-bold">{data.length}</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Occupancy Rate</h3>
                        <p className="text-2xl font-bold">{Math.round((data.length / 30) * 100)}%</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Vacant Rooms</h3>
                        <p className="text-2xl font-bold">{30 - data.length}</p>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default Users



// import React from 'react';
// import { useGetAllTenantQuery } from '../../redux/apis/societyAdminApi';
// import { Users, UsersIcon } from 'lucide-react';

// const Users = () => {
//     const { data = [] } = useGetAllTenantQuery();
//     console.log(data, "data");

//     return (
//         <div>
//             <div className="bg-white rounded-xl shadow-md">
//                 <div className="bg-gray-100 px-6 py-4 ml-5 border-b font-semibold text-gray-700">
//                     <div className="flex gap-5">
//                         <p>All Floors</p>
//                         <span>Floor 1</span>
//                         <span>Floor 2</span>
//                         <span>Floor 3</span>
//                     </div>
//                 </div>

//                 <div className="p-6">
//                     <h3 className="text-lg font-bold text-gray-800 mb-4">Floor 1 - Tenant List</h3>

//                     <div className="overflow-x-auto rounded-lg shadow ring-1 ring-gray-200">
//                         <table className="min-w-full divide-y divide-gray-200 text-xs">
//                             <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider">
//                                 <tr>
//                                     {[
//                                         '#', 'Name', 'Email', 'Flat No', 'Type', 'Gender',
//                                         'Contact', 'MoveIn', 'MoveOut', 'Payment', 'Maintenance',
//                                         'Status', 'Date', 'Action'
//                                     ].map((head, idx) => (
//                                         <th key={idx} className="px-3 py-2 text-left whitespace-nowrap">{head}</th>
//                                     ))}
//                                 </tr>
//                             </thead>
//                             <tbody className="divide-y divide-gray-100 bg-white">
//                                 {data.map((item, i) => (
//                                     <tr key={i} className="hover:bg-gray-50">
//                                         <td className="px-3 py-2">{i + 1}</td>
//                                         <td className="px-3 py-2 font-medium">{item.name}</td>
//                                         <td className="px-3 py-2">{item.email}</td>
//                                         {/* <td className="px-3 py-2">10{i + 1}</td> */}
//                                         <td className="px-3 py-2">{item.flatNumber}</td>
//                                         <td className="px-3 py-2">{item.type}</td>
//                                         <td className="px-3 py-2">{item.gender}</td>
//                                         <td className="px-3 py-2 whitespace-nowrap">{item.mobile}</td>
//                                         <td className="px-3 py-2 whitespace-nowrap">{item.moveindate}</td>
//                                         <td className="px-3 py-2 whitespace-nowrap">{item.moveoutdate}</td>
//                                         <td className="px-3 py-2">₹{item.paymentAmount}</td>
//                                         <td className="px-3 py-2">₹{item.maintenanceAmount}</td>
//                                         <td className="px-3 py-2">
//                                             <span className={`px-2 py-1 rounded-full text-white text-[10px] ${item.paymentStatus === 'Paid' ? 'bg-green-500' : 'bg-red-500'
//                                                 }`}>
//                                                 {item.paymentStatus}
//                                             </span>
//                                         </td>
//                                         <td className="px-3 py-2">{item.date}</td>
//                                         <td className="px-3 py-2 text-center">
//                                             <UsersIcon size={18} className="text-blue-500 inline" />
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>


//                 {/* Stats Summary */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
//                     <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
//                         <h3 className="text-sm font-medium text-gray-500 mb-2">Total Residents</h3>
//                         <p className="text-2xl font-bold">{data.length}</p>
//                     </div>

//                     <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
//                         <h3 className="text-sm font-medium text-gray-500 mb-2">Occupancy Rate</h3>
//                         <p className="text-2xl font-bold">{Math.round((data.length / 30) * 100)}%</p>
//                     </div>

//                     <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
//                         <h3 className="text-sm font-medium text-gray-500 mb-2">Vacant Rooms</h3>
//                         <p className="text-2xl font-bold">{30 - data.length}</p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Users;
