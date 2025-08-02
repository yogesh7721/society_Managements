import React from 'react'

const AboutUs = () => {
    return (
        <div>
            <div className="min-h-screen bg-gray-100 py-12 px-4 md:px-20">
                <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-8">
                    <h1 className="text-4xl font-bold text-blue-700 mb-6 text-center">About Our Society Maintenance</h1>

                    <p className="text-gray-700 text-lg mb-4">
                        Welcome to <strong>Smart Society Maintenance</strong> – your one-stop digital platform to manage all your society’s day-to-day needs.
                    </p>

                    <p className="text-gray-700 text-lg mb-4">
                        We help housing societies streamline their operations with digital solutions for managing <strong>bills, complaints, notices, events, gate passes</strong> and much more. Our system ensures transparency, accountability, and ease of use for residents and management alike.
                    </p>

                    <p className="text-gray-700 text-lg mb-4">
                        Whether you are a resident, committee member, or security staff, our app is designed to make your society experience smooth, secure, and smart.
                    </p>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        <div className="bg-blue-100 p-6 rounded-xl shadow">
                            <h3 className="text-xl font-semibold text-blue-800 mb-2">🧾 Easy Billing</h3>
                            <p className="text-gray-700 text-sm">Generate and pay maintenance bills effortlessly.</p>
                        </div>
                        <div className="bg-green-100 p-6 rounded-xl shadow">
                            <h3 className="text-xl font-semibold text-green-800 mb-2">📢 Smart Notices</h3>
                            <p className="text-gray-700 text-sm">Broadcast society announcements in one click.</p>
                        </div>
                        <div className="bg-yellow-100 p-6 rounded-xl shadow">
                            <h3 className="text-xl font-semibold text-yellow-800 mb-2">🛠️ Complaint Tracking</h3>
                            <p className="text-gray-700 text-sm">Register and track complaints with real-time updates.</p>
                        </div>
                    </div>

                    <div className="mt-10 text-center">
                        <p className="text-gray-600">Have questions or want to join? <span className="text-blue-600 font-semibold">Contact us today!</span></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutUs
