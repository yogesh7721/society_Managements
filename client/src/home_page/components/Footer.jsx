import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'

const Footer = () => {
    return (
        <div>
            {/* Footer */}
            <footer className="bg-gray-700 text-white py-10">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Column 1: Logo + About */}
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Harmony Society</h2>
                        <p className="text-sm text-gray-300">
                            A trusted platform for managing your society's needs — maintenance, complaints, announcements and more.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/" className="hover:text-white">Home</a></li>
                            <li><a href="/about" className="hover:text-white">About Us</a></li>
                            <li><a href="/services" className="hover:text-white">Services</a></li>
                            <li><a href="/contact" className="hover:text-white">Contact</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact + Social */}
                    <div>
                        <h3 className="text-xl font-semibold mb-3">Contact</h3>
                        <p className="text-sm text-gray-300 mb-2">Email: contact@harmonysociety.com</p>
                        <p className="text-sm text-gray-300 mb-4">Phone: +91 98765 43210</p>

                        <div className="flex space-x-4 text-lg">
                            <a href="#" className="hover:text-blue-300"><FaFacebookF /></a>
                            <a href="#" className="hover:text-blue-300"><FaInstagram /></a>
                            <a href="#" className="hover:text-blue-300"><FaTwitter /></a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="text-center text-xs text-gray-400 mt-10">
                    © {new Date().getFullYear()} Harmony Society. All Rights Reserved.
                </div>
            </footer>
        </div>
    )
}

export default Footer
