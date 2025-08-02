
import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetViewTenantProfileQuery } from '../../../redux/apis/societyAdminApi';
import {
    Mail, Phone, User, Home, CalendarDays, BadgeIndianRupee, BadgeCheck, MoveRight
} from 'lucide-react';

const ViewTenantProfile = () => {
    const { id } = useParams();
    const { data, isLoading, error } = useGetViewTenantProfileQuery(id);
    console.log(data);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading tenant profile.</p>;

    return (
        <div className="max-w-5xl mx-auto mt-10 bg-white shadow-2xl rounded-sm p-8 border border-purple-200 transition hover:shadow-purple-300">
            <div className="grid md:grid-cols-2 gap-10 items-center">

                <div className="text-center md:text-left space-y-4 ml-8">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/61/61205.png"
                        alt="Tenant Avatar"
                        className="w-32 h-32 rounded-full mx-auto md:mx-0 border-4 border-purple-500 shadow-md"
                    />
                    <h2 className="text-4xl font-bold text-purple-700">{data?.name}</h2>

                    <p className="flex items-center justify-center md:justify-start gap-2 text-gray-600 text-base">
                        <Mail className="w-4 h-4" /> {data?.email}
                    </p>
                    <p className="flex items-center justify-center md:justify-start gap-2 text-gray-600 text-base">
                        <Phone className="w-4 h-4" /> {data?.mobile}
                    </p>

                    <span className={`inline-block px-4 py-1 mt-4 rounded-full text-sm font-semibold shadow-sm
            ${data?.paymentStatus === 'Paid'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'}`}>
                        <BadgeCheck className="inline w-4 h-4 mr-1" />
                        {data?.paymentStatus}
                    </span>
                </div>

                <div className="bg-gradient-to-br from-purple-100 to-purple-300 rounded-sm -mx-40 p-6 space-y-4 text-sm text-gray-800 shadow-inner mr-10">
                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><User className="w-4 h-4 text-purple-500" /> Gender</span>
                        <span>{data?.gender}</span>
                    </div>

                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><Home className="w-4 h-4 text-purple-500" /> Flat Number</span>
                        <span>{data?.flatNumber}</span>
                    </div>

                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><MoveRight className="w-4 h-4 text-purple-500" /> Type</span>
                        <span>{data?.type}</span>
                    </div>

                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><CalendarDays className="w-4 h-4 text-purple-500" /> Move-In Date</span>
                        <span>{data?.moveindate}</span>
                    </div>

                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><CalendarDays className="w-4 h-4 text-purple-500" /> Move-Out Date</span>
                        <span>{data?.moveoutdate}</span>
                    </div>

                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><CalendarDays className="w-4 h-4 text-purple-500" /> Registered On</span>
                        <span>{data?.date}</span>
                    </div>

                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><BadgeIndianRupee className="w-4 h-4 text-purple-500" /> Payment Amount</span>
                        <span>₹{data?.paymentAmount}</span>
                    </div>

                    <div className="flex justify-between items-center border-b pb-2">
                        <span className="flex items-center gap-2 font-medium"><BadgeIndianRupee className="w-4 h-4 text-purple-500" /> Maintenance</span>
                        <span>₹{data?.maintenanceAmount}</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2 font-medium"><CalendarDays className="w-4 h-4 text-purple-500" /> Payment Date</span>
                        <span>{data?.paymentDate}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewTenantProfile;
