
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as yup from 'yup'
import { useTenantUpdateMutation } from "../../../redux/apis/authApi";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useLazyGetAllPaymentQuery } from "../../../redux/apis/societyAdminApi";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Payments = () => {
    const navigate = useNavigate()
    const [show, setShow] = useState(false)
    const [getpayment, { data, isSuccess, isError, isLoading, error }] = useLazyGetAllPaymentQuery()

    const [selectedTenantPayment, setSelectedTenantPayment] = useState(null);

    const handleEditClick = (tenant) => {
        setSelectedTenantPayment(tenant);
        setShow(true);
    };

    useEffect(() => {
        getpayment()
    })


    if (isLoading) return <p className="text-center mt-10">Loading payments...</p>;
    if (error) return <p className="text-center text-red-500 mt-10">Error loading data.</p>;

    if (!data || data.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-tr from-blue-50 to-white p-8 text-center">
                <h2 className="text-2xl text-gray-600">No payment records found 🎉</h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-tr from-blue-50 to-white p-8">
            <div className=" mx-auto bg-white rounded-xl shadow-lg p-8">
                <div className="flex justify-between">
                    <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
                        📄 Society Maintenance - Payment Records
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left table-auto border-collapse shadow-sm">
                        <thead className="bg-blue-100 text-blue-700 uppercase text-sm tracking-wider">
                            <tr className="text-center">
                                <th className="px-4 border border-gray-300 py-3">#</th>
                                <th className="px-4 border border-gray-300 py-3">Tenant</th>
                                <th className="px-4 border border-gray-300 py-3">Flat</th>
                                <th className="px-4 border border-gray-300 py-3 text-right">Maintance Amount (₹)</th>
                                <th className="px-4 border border-gray-300 py-3 text-right">Amount (₹)</th>
                                <th className="px-4 border border-gray-300 py-3">Date</th>
                                <th className="px-4 border border-gray-300 py-3">PaymentDate</th>
                                <th className="px-4 border border-gray-300 py-3 text-center">Status</th>
                                <th className="px-4 border border-gray-300 py-3 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, index) => (
                                <tr
                                    key={item._id || index}
                                    className="border-b hover:bg-blue-50 transition-colors duration-200 text-center"
                                >
                                    <td className="px-4 py-3 border border-gray-300">{index + 1}</td>
                                    <td className="px-4 py-3 border border-gray-300 font-medium">{item.name}</td>
                                    <td className="px-4 py-3 border border-gray-300">{item.flatNumber}</td>

                                    <td className="px-4 py-3 border border-gray-300 font-semibold text-green-600 ">
                                        ₹{item.maintenanceAmount}
                                    </td>
                                    <td className="px-4 py-3 border border-gray-300 font-semibold text-green-600 ">
                                        ₹{item.paymentAmount}
                                    </td>

                                    <td className="px-4 py-3 border border-gray-300">{item.date}</td>
                                    <td className="px-4 py-3 border border-gray-300 text-center">
                                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                                            {item.paymentDate}
                                        </span>
                                    </td>


                                    <td className="px-4 py-3 text-center border border-gray-300">
                                        <span
                                            className={`text-xs font-semibold px-3 py-1 rounded-sm 
                                                    ${item.paymentStatus === 'Paid'
                                                    ? 'bg-green-500 text-white'
                                                    : 'bg-red-500 text-white'}`}
                                        >
                                            {item.paymentStatus}
                                        </span>
                                    </td>


                                    <td className="text-center border border-gray-300">
                                        <button onClick={() => handleEditClick(item)} className="bg-green-500 text-black px-3 py-1 rounded hover:bg-green-700">
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedTenantPayment && (
                <PaymentsUpdate show={show} setShow={setShow} getpayment={getpayment} paymentData={selectedTenantPayment} />)

            }

        </div >
    );
}


const PaymentsUpdate = ({ show, setShow, paymentData, getpayment }) => {
    const [paymentUpdate, { isSuccess, isError, error, isLoading }] = useTenantUpdateMutation()
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            paymentDate: paymentData.paymentDate || '',
            paymentAmount: paymentData.paymentAmount || '',
            maintenanceAmount: paymentData.maintenanceAmount || '',
            paymentStatus: paymentData.paymentStatus || '',
        },
        validationSchema: yup.object({
            paymentDate: yup.string().required("Enter paymentDate"),
            paymentAmount: yup.string().required("Enter paymentAmount"),
            maintenanceAmount: yup.string().required("Enter maintenanceAmount"),
            paymentStatus: yup.string().required("Enter paymentStatus"),
        }),
        onSubmit: async (values, { resetForm }) => {
            await paymentUpdate({ id: paymentData._id, userData: values })
            setShow(false)
            resetForm()
        }
    })
    useEffect(() => {
        getpayment()
        // if (isSuccess) {
        //     return <DotLottieReact
        //         src="https://lottie.host/06b87f17-3b8f-467d-9822-a4f45549343d/9LexefQdsx.lottie"
        //         loop
        //         autoplay
        //     />
        // }
    }, [isSuccess, isError])



    return (
        <Dialog open={show} onClose={() => setShow(false)} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
                <DialogPanel className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl border border-gray-200">
                    <DialogTitle className="text-2xl font-semibold text-center text-purple-700 mb-6">
                        💳 Tenant Payment
                    </DialogTitle>

                    <form onSubmit={formik.handleSubmit} className="space-y-4">
                        <div className="flex flex-col">
                            <label className="mb-1 font-medium text-gray-700">Payment Date</label>
                            <input
                                name="paymentDate"
                                type="date"
                                onChange={formik.handleChange}
                                value={formik.values.paymentDate}
                                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                                placeholder="Payment Date"
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="mb-1 font-medium text-gray-700">Payment Amount</label>
                            <input
                                name="paymentAmount"
                                type="number"
                                onChange={formik.handleChange}
                                value={formik.values.paymentAmount}
                                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                                placeholder="Payment Amount"
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="mb-1 font-medium text-gray-700">Maintenance Amount</label>
                            <input
                                name="maintenanceAmount"
                                type="number"
                                onChange={formik.handleChange}
                                value={formik.values.maintenanceAmount}
                                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                                placeholder="Maintenance Amount"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="" className="mb-1 font-medium text-gray-700">Payment Status</label>
                            <select name="paymentStatus" onChange={formik.handleChange} value={formik.values.paymentStatus} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400" id="">
                                <option value="">Status</option>
                                <option value="Paid">Paid</option>
                                <option value="Pending">Pending</option>
                                <option value="Overdue">Overdue</option>
                            </select>
                        </div>

                        <div className="flex justify-center pt-4">
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-full hover:opacity-90 transition duration-300"
                            >
                                Make Payment
                            </button>
                        </div>
                    </form>
                </DialogPanel>
            </div>
        </Dialog>

    )
}



export default Payments;



