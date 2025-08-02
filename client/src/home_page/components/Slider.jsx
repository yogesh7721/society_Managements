import { Filter } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const slides = [
    {
        title: "Stay Connected with Residents",
        description: "Send notices, schedule meetings, and more.",
        // image: "https://images.prismic.io/societysocial/70be149d-dd82-4174-b62e-38497b5c9398_Untitled+design+-+2024-01-29T103809.453.png?auto=compress,format",
        image: "https://im.proptiger.com/1/720495/6/westend-avenue-elevation-4942168.jpeg",
    },
    {
        title: "Manage Your Society Seamlessly",
        description: "All-in-one platform for bills, complaints & notices.",
        image: "https://i2.wp.com/mysocietyclub.com/blog/wp-content/uploads/2019/03/Building-2.jpg?fit=1920%2C1272&ssl=1",
    },
    {
        title: "Easy Online Maintenance Payments",
        description: "Pay dues with full transparency & history tracking.",
        image: "https://images.nobroker.in/images/8a9fb38394b606530194b65e52142116/8a9fb38394b606530194b65e52142116_98364_463355_medium.jpg",
    },
];

const Slider = () => {
    const [showLoginOptions, setShowLoginOptions] = useState(false);
    const [current, setCurrent] = useState(0);
    const navigate = useNavigate()

    // Auto-slide every 5s
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 2000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () =>
        setCurrent((prev) => (prev + 1) % slides.length);

    const prevSlide = () =>
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);


    return (
        <div className="text-gray-800  min-h-screen">
            {/* Header */}

            {/* Hero Section with Carousel */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                        />

                        {/* Overlay Content */}
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white px-4 text-center">
                            <div className="max-w-3xl">
                                <h2 className="text-3xl md:text-5xl font-bold mb-3">
                                    {index === 0
                                        ? "Welcome to Smart Society Management"
                                        : index === 1
                                            ? "Track Complaints, Bills & Events Easily"
                                            : "Experience Seamless Digital Living"}
                                </h2>
                                <p className="text-lg">
                                    {index === 0
                                        ? "A complete platform for residents and admins"
                                        : index === 1
                                            ? "Manage everything from one dashboard"
                                            : "Stay connected with your society anywhere, anytime."}
                                </p>
                            </div>
                        </div>

                        <div className="absolute top-5 right-5">
                            <select
                                className="bg-indigo-400 text-white rounded-md px-4 py-2 shadow transition"
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value) navigate(value);
                                }}
                            >
                                <option value="">Login</option>
                                <option className="text-black" value="/societyadminRegister">
                                    SocietyAdmin Login
                                </option>
                                <option className="text-black" value="/adminRegister">
                                    Admin Login
                                </option>
                            </select>
                        </div>
                    </div>
                ))}

                {/* Arrows */}
                <button
                    onClick={prevSlide}
                    className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white bg-black/30 p-2 rounded-full hover:bg-black/50"
                >
                    ❮
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white bg-black/30 p-2 rounded-full hover:bg-black/50"
                >
                    ❯
                </button>

                {/* Indicators */}
                <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrent(idx)}
                            className={`w-3 h-3 rounded-full ${idx === current ? "bg-white" : "bg-white/50"
                                }`}
                        />
                    ))}
                </div>
            </div>

        </div >
    );
};


export default Slider;
