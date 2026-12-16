
import React from "react";
import NeonBookLogo from "../assets/NeonBookLogo.png";

function NavBar() {
    return (
        <header className="relative w-full h-20 bg-[#08091f]/95 backdrop-blur-xl border-b border-violet-400/20 shadow-[0_5px_25px_rgba(139,92,246,0.15)]">

            <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6 md:px-12">

                {/* Logo */}
                <a href="#" className="flex items-center flex-shrink-0">
                    <img
                        src={NeonBookLogo}
                        alt="Library Management System"
                        className="h-14 w-auto object-contain mix-blend-screen drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                    />
                </a>

                {/* Search Bar */}
                <div className="relative hidden md:flex flex-1 max-w-md mx-8 items-center">

                    <i className="bx bx-search absolute left-4 text-xl text-gray-400"></i>

                    <input
                        type="text"
                        placeholder="Search books, members..."
                        className="w-full py-2.5 pl-12 pr-4 rounded-full
                        bg-white/5 border border-white/15
                        text-white placeholder-gray-400
                        outline-none
                        focus:border-cyan-400
                        focus:bg-white/10
                        focus:ring-2 focus:ring-cyan-400/20
                        transition-all duration-300"
                    />

                </div>

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center gap-3 flex-shrink-0">

                    <a
                        href="#"
                        className="px-5 py-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300"
                    >
                        Home
                    </a>

                    <a
                        href="#"
                        className="px-5 py-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300"
                    >
                        About
                    </a>

                    <a
                        href="#"
                        className="px-5 py-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300"
                    >
                        Help
                    </a>

                </nav>

                {/* Mobile Menu Icon */}
                <i className="bx bx-menu md:hidden block text-4xl text-white cursor-pointer"></i>

            </div>

            {/* Purple / Cyan Accent */}
            <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-violet-700 via-purple-500 to-cyan-400 opacity-80"></div>

        </header>
    );
}

export default NavBar;
