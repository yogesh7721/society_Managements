import React from "react";
import {
    BellAlertIcon,
    ClipboardDocumentListIcon,
    UserPlusIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { useGetSecurityQuery } from "../../redux/apis/securityApi";

const SecurityGaurdHome = () => {
    const navigate = useNavigate();
    const { data, isLoading, isError } = useGetSecurityQuery();

    if (isLoading) return <p className="p-6">Loading...</p>;
    if (isError || !data) return <p className="p-6 text-red-600">Failed to load data</p>;

    const securityGuards = Array.isArray(data) ? data : [data];

    return (
        <div className="min-h-screen bg-gradient-to-r from-slate-100 to-white p-6">
            <div className="flex justify-between">
                <header className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        👮 Welcome, Guard {securityGuards[0]?.name || "N/A"}
                    </h1>
                    <p className="text-gray-500">Have a secure and productive day.</p>
                </header>
                <div className=" mr-9">
                    <div className="flex flex-col items-center gap-3">
                        <select
                            className="px-4 py-2 rounded text-white bg-green-600 hover:bg-green-700 transition w-full max-w-xs"
                            onChange={(e) => {
                                const selected = e.target.value;
                                if (selected === "addSecurity") {
                                    navigate("/societyAdmin/securityRegister");
                                } else if (selected === "visitorLog") {
                                    // Replace this with your navigation path for visitor log
                                    navigate("/societyAdmin/visitorLog");
                                } else if (selected === "emergencyAlert") {
                                    // Replace this with your emergency alert logic
                                    alert("Emergency alert triggered!");
                                }
                            }}
                        >
                            <option value="" disabled selected>
                                Select Action
                            </option>
                            <option className="bg-white text-black" value="addSecurity">Add Security Guard</option>
                            <option className="bg-white text-black" value="visitorLog">View Visitor Log</option>
                            <option className="bg-white text-black" value="emergencyAlert">Emergency Alert</option>
                        </select>
                    </div>
                </div>
                {/* </div> */}
            </div>

            {/* Stats Section */}
            <div className="flex flex-col md:flex-row gap-5">
                {/* Today's Stats Card */}
                <div className="bg-white mb-5 rounded-xl shadow hover:shadow-lg transition text-center w-full md:w-1/2">
                    <h2 className="text-xl font-semibold text-gray-800">Today's Stats</h2>
                    <div className="flex justify-around text-gray-700 p-4">
                        <div>
                            <p className="text-lg font-bold">{data.length}</p>
                            <p className="text-sm">Security Guard</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold">12</p>
                            <p className="text-sm">Visitors</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold">2</p>
                            <p className="text-sm">Alerts</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold">3</p>
                            <p className="text-sm">Approvals</p>
                        </div>
                    </div>
                </div>

                {/* Notice Board Card */}
                <div className="bg-white p-6 rounded-xl shadow text-gray-700 w-full md:w-1/3">
                    <h2 className="text-xl font-semibold mb-2">Notice Board</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Maintain logbook accuracy daily.</li>
                        <li>Emergency contacts updated on 22 May.</li>
                        <li>Security review scheduled for 28 May.</li>
                    </ul>
                </div>
            </div>





            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Profile Section */}
                {securityGuards.map((guard, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                    >
                        <h2 className="text-xl font-semibold mb-2">Profile</h2>
                        <p className="text-gray-600"><strong>Name:</strong> {guard.name}</p>
                        <p className="text-gray-600"><strong>Name:</strong> {guard.email}</p>
                        <p className="text-gray-600"><strong>Mobile:</strong> {guard.mobile}</p>
                        <p className="text-gray-600"><strong>Shift:</strong> {guard.shift}</p>
                    </div>
                ))}



            </section>

            {/* Notice Board */}

        </div >
    );
};

export default SecurityGaurdHome;
