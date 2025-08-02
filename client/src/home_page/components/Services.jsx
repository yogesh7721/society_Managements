import React from 'react'

const Services = () => {
    return <>
        {/* our Services */}
        < section className="py-16 bg-gray-50 dark:bg-white" >
            <div className="max-w-6xl mx-auto px-6">
                <h3 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-gray-900">
                    Our Society Services
                </h3>
                <div className="grid md:grid-cols-3 gap-12">
                    {[
                        {
                            title: "Online Maintenance Payment",
                            desc: "Pay your monthly maintenance bills online with secure transactions and view payment history anytime.",
                        },
                        {
                            title: "Complaint Management",
                            desc: "Raise and track complaints directly from the app. Get notified when resolved.",
                        },
                        {
                            title: "Notice Board & Alerts",
                            desc: "Stay updated with society announcements, event schedules, and important notices.",
                        },
                        {
                            title: "Swimming Pool",
                            desc: "Enjoy access to a well-maintained swimming pool for relaxation and fitness.",
                        },
                        {
                            title: "Premium Houses",
                            desc: "Spacious, luxurious homes designed for comfort, style, and convenience.",
                        },
                        {
                            title: "Garden & Greenery",
                            desc: "Beautiful landscaped gardens offering fresh air and natural beauty.",
                        },
                        {
                            title: "Fully Equipped Gym",
                            desc: "Keep fit with access to a modern gym loaded with fitness equipment.",
                        },
                        {
                            title: "Grocery Store",
                            desc: "Shop daily essentials right inside the society at the local store.",
                        },
                        {
                            title: "24/7 High Security",
                            desc: "Round-the-clock surveillance and gated access for your safety.",
                        },
                    ].map((service, i) => (
                        <div
                            key={i}
                            className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow transition-transform duration-300 hover:scale-95"
                        >
                            <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    </>
}

export default Services
