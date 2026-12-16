
import React from "react";
import NeonBookLogo from "../assets/NeonBookLogo.png";

function NavBar() {

    return (
        <header className="w-full h-20 bg-[#08091f] shadow-lg border-b border-white/10">

            <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6 md:px-12">

                {/* Logo */}
                <a href="#" className="flex items-center">
                    <img
                        src={NeonBookLogo}
                        alt="Library Management System"
                        className="h-14 w-auto object-contain"
                    />
                </a>

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center gap-8">

                    <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                        Home
                    </a>

                    <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                        About
                    </a>

                    <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                        Help
                    </a>

                </nav>

            </div>

        </header>
    );
}

export default NavBar;
