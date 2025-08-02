
import React, { useEffect, useState } from 'react';
import { useLazyGetAllTenantQuery } from '../../../redux/apis/societyAdminApi';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useTenantUpdateMutation } from '../../../redux/apis/authApi';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';

const SocietyAdminDash = () => {
    const navigate = useNavigate()

    const [getAllTenant, { data, isSuccess, isError, isLoading, error }] = useLazyGetAllTenantQuery()
    const [open, setOpen] = useState(false);
    const [selectedTenant, setSelectedTenant] = useState(null);

    const handleEditClick = (tenant) => {
        setSelectedTenant(tenant);
        setOpen(true);
    };

    useEffect(() => {
        getAllTenant()
    }, [])

    return (
        <div className="p-6">
            <h3 className="text-lg font-bold mb-4">Tenant List</h3>
            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 mt-5">
                <div className="bg-white p-4 rounded-lg shadow-2xl border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Total Residents</h3>
                    <p className="text-2xl font-bold">{data?.length}</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-2xl border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Total Rooms</h3>
                    <p className="text-2xl font-bold">30</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-2xl border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Occupancy Rate</h3>
                    <p className="text-2xl font-bold">{Math.round((data?.length / 30) * 100)}%</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-2xl border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Vacant Rooms</h3>
                    <p className="text-2xl font-bold">{30 - data?.length}</p>
                </div>

            </div>
            <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-100">
                    <tr>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>id</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>Name</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>Email</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>Flat No</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>Type</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>Gender</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>Contact</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>MoveIn</th>
                        <th className='text-xs border border-gray-400 px-3 py-3 whitespace-nowrap'>Date</th>
                        <th className='text-xs px-3 border border-gray-400 py-3 whitespace-nowrap'>Profile</th>
                        <th className='text-xs px-3 border border-gray-400 py-3 whitespace-nowrap'>Action</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y">
                    {data?.map((item, i) => (
                        <tr key={item._id}>
                            <td className="px-3 py-2 border border-gray-400">{i + 1}</td>
                            <td className="px-3 py-2 border border-gray-400 font-medium">{item.name}</td>
                            <td className="px-3 py-2 border border-gray-400">{item.email}</td>
                            <td className="px-3 py-2 border border-gray-400">{item.flatNumber}</td>
                            <td className="px-3 py-2 border border-gray-400">{item.type}</td>
                            <td className="px-3 py-2 border border-gray-400">{item.gender}</td>
                            <td className="px-3 py-2 border border-gray-400 whitespace-nowrap">{item.mobile}</td>
                            <td className="px-3 py-2 border border-gray-400 whitespace-nowrap">{item.moveindate}</td>
                            <td className="px-3 py-2 border border-gray-400">{item.date}</td>
                            <td onClick={() => navigate(`/societyAdmin/viewProfile/${item._id}`)} className="px-3 py-2 border border-gray-400 text-blue-700 ont-semibold text-center underline hover:text-sm">View</td>
                            <td className="px-3 py-2 border border-gray-400">
                                <button
                                    className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                                    onClick={() => handleEditClick(item)}>
                                    Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedTenant && (
                <TenantUpdate open={open} getAllTenant={getAllTenant} setOpen={setOpen} tenantData={selectedTenant} />
            )}
        </div>
    );
};

const TenantUpdate = ({ open, setOpen, tenantData, getAllTenant }) => {
    const [TenantUpdate, { isSuccess, isError, error }] = useTenantUpdateMutation();
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: tenantData.name || '',
            email: tenantData.email || '',
            mobile: tenantData.mobile || '',
            flatNumber: tenantData.flatNumber || '',
            type: tenantData.type || '',
            gender: tenantData.gender || '',
            moveinDate: tenantData.moveindate || '',
            moveoutdate: tenantData.moveoutdate || '',
            date: tenantData.date || '',
            paymentAmount: tenantData.paymentAmount || '',
            maintenanceAmount: tenantData.maintenanceAmount || '',
            paymentDate: tenantData.paymentDate || '',
            paymentStatus: tenantData.paymentStatus || '',
        },
        validationSchema: yup.object({
            name: yup.string().required('Required'),
            email: yup.string().email('Invalid email').required('Required'),
            flatNumber: yup.string().required('Required'),
            type: yup.string().required('Required'),
            gender: yup.string().required('Required'),
            moveinDate: yup.string().required('Required'),
            moveoutdate: yup.string().required('Required'),
            paymentAmount: yup.number().required('Required'),
            maintenanceAmount: yup.number().required('Required'),
            paymentDate: yup.string().required('Required'),
            paymentStatus: yup.string().required('Required'),
        }),
        onSubmit: async (values) => {
            await TenantUpdate({ id: tenantData._id, userData: values });
            setOpen(false);
        },
    });
    useEffect(() => {
        if (isSuccess) {
            toast.success(" Tenant Update Success ...! ")
        }
    }, [isSuccess])
    useEffect(() => {
        if (isError) {
            toast.success(JSON.stringify(isError, null, 2))
        }
    }, [isError])

    useEffect(() => {
        getAllTenant()
    }, [isSuccess, isError])
    return (
        <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-black/30" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
                <DialogPanel className="bg-white rounded-lg p-6 w-full max-w-xl shadow-xl">
                    <DialogTitle className="text-lg font-bold mb-4">Update Tenant</DialogTitle>
                    <form onSubmit={formik.handleSubmit} className="space-y-2">

                        <div className='flex gap-5'>
                            <div>
                                <label htmlFor="name">Name</label>
                                <input name="name" onChange={formik.handleChange} value={formik.values.name} className="w-60 p-2 border rounded" placeholder="Name" />
                            </div>
                            <div>
                                <label htmlFor="email">Email</label>
                                <input name="email" onChange={formik.handleChange} value={formik.values.email} className="w-60 p-2 border rounded" placeholder="Email" />
                            </div>
                        </div>

                        <div className='flex gap-5'>
                            <div>
                                <label htmlFor="mobile">Mobile</label>
                                <input name="mobile" onChange={formik.handleChange} value={formik.values.mobile} className="w-60 p-2 border rounded" placeholder="Mobile" />
                            </div>
                            <div>
                                <label htmlFor="gender">Gender</label>
                                <select name="gender" onChange={formik.handleChange} value={formik.values.gender} className="w-60 p-2 border rounded">
                                    <option value="">Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className='flex gap-5'>
                            <div>
                                <label htmlFor="flatNumber">Flat Number</label>
                                <input name="flatNumber" onChange={formik.handleChange} value={formik.values.flatNumber} className="w-60 p-2 border rounded" placeholder="Flat Number" />
                            </div>
                            <div>
                                <label htmlFor="type">Type</label>
                                <select name="type" onChange={formik.handleChange} value={formik.values.type} className="w-60 p-2 border rounded">
                                    <option value="">Type</option>
                                    <option value="1 BHK">1 BHK</option>
                                    <option value="2 BHK">2 BHK</option>
                                </select>
                            </div>
                        </div>

                        <div className='flex gap-5'>
                            <div>
                                <label htmlFor="moveinDate">Move In Date</label>
                                <input name="moveinDate" type="date" onChange={formik.handleChange} value={formik.values.moveinDate} className="w-60 p-2 border rounded" />
                            </div>
                            <div>
                                <label htmlFor="moveoutdate">Move Out Date</label>
                                <input name="moveoutdate" type="date" onChange={formik.handleChange} value={formik.values.moveoutdate} className="w-60 p-2 border rounded" />
                            </div>
                        </div>

                        <div>
                            <div>

                                <label htmlFor="date">Date</label>
                            </div>
                            <input name="date" type="date" onChange={formik.handleChange} value={formik.values.date} className='w-60 p-2 border rounded' />
                        </div>

                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                            <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded">Update</button>
                        </div>
                    </form>
                </DialogPanel>
            </div>
        </Dialog>
    );
};
export default SocietyAdminDash;
