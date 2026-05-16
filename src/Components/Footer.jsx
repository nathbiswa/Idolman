"use client";

import Link from "next/link";
import {
    Facebook,
    Github,
    Linkedin,
    Mail,
    Phone,
    MapPin,
} from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { GiThunderBlade } from "react-icons/gi";
import { LiaLinkedin } from "react-icons/lia";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-20">
            <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-10">

                {/* LOGO + ABOUT */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">Idoleman</h2>
                    <p className="text-sm">
                        Idoleman is a modern learning platform where you can build skills,
                        create real-world projects, and grow your career.
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Quick Links
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link href="/" className="hover:text-white">Home</Link>
                        </li>
                        <li>
                            <Link href="/courses" className="hover:text-white">Courses</Link>
                        </li>
                        <li>
                            <Link href="/add-course" className="hover:text-white">
                                Add Course
                            </Link>
                        </li>
                        <li>
                            <Link href="/dashboard" className="hover:text-white">
                                Dashboard
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* CONTACT */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Contact
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2">
                            <Mail size={16} /> support@idoleman.com
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone size={16} /> +880 1234-567890
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin size={16} /> Bangladesh
                        </li>
                    </ul>
                </div>

                {/* SOCIAL */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Follow Us
                    </h3>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white">
                            <FaFacebook />
                        </a>
                        <a href="#" className="hover:text-white">
                            <GiThunderBlade />
                        </a>
                        <a href="#" className="hover:text-white">
                            <LiaLinkedin />
                        </a>
                    </div>
                </div>
            </div>

            {/* BOTTOM */}
            <div className="border-t border-gray-700 text-center py-4 text-sm">
                © {new Date().getFullYear()} Idoleman. All rights reserved.
            </div>
        </footer>
    );
}