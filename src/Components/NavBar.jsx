
import React, { useState } from "react";
import NeonBookLogo from "../assets/NeonBookLogo.png";

function NavBar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="relative z-50 w-full h-20 bg-[#08091f]/95 backdrop-blur-xl border-b border-violet-400/20 shadow-[0_5px_25px_rgba(139,92,246,0.15)]">

            <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6 md:px-12">

                {/* Logo */}
                <a href="NeonBookLogo" className="flex items-center flex-shrink-0">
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

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-3 flex-shrink-0">

                    <a href="Home" className="px-5 py-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300">
                        Home
                    </a>

                    <a href="Books" className="px-5 py-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300">
                        Books
                    </a>

                    <a href="About" className="px-5 py-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300">
                        About
                    </a>

                    <a href="Help" className="px-5 py-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300">
                        Help
                    </a>

                </nav>

                {/* Mobile Menu Icon */}
                <button
                    className="md:hidden text-4xl text-white hover:text-cyan-400 transition-colors duration-300"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                >
                    <i className={`bx ${isMenuOpen ? "bx-x" : "bx-menu"}`}></i>
                </button>

            </div>

            {/* Mobile Dropdown Menu */}
            <div
                className={`absolute md:hidden top-full left-0 w-full
                bg-[#08091f]/98 backdrop-blur-xl
                border-b border-violet-400/20
                shadow-[0_10px_25px_rgba(139,92,246,0.2)]
                flex flex-col items-center gap-2 py-5 px-6
                transition-all duration-300 ease-in-out
                ${isMenuOpen
                    ? "opacity-100 translate-y-0 visible"
                    : "opacity-0 -translate-y-3 invisible pointer-events-none"
                }`}
            >

                <a
                    href="Home"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-center py-3 rounded-xl text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300"
                >
                    <i className="bx bx-home-alt mr-2"></i>
                    Home
                </a>

                <a
                    href="Books"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-center py-3 rounded-xl text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300"
                >
                    <i className="bx bx-book mr-2"></i>
                    Books
                </a>

                <a
                    href="About"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-center py-3 rounded-xl text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300"
                >
                    <i className="bx bx-info-circle mr-2"></i>
                    About
                </a>

                <a
                    href="Help"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-center py-3 rounded-xl text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300"
                >
                    <i className="bx bx-help-circle mr-2"></i>
                    Help
                </a>

            </div>

            {/* Purple / Cyan  */}
            <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-violet-700 via-purple-500 to-cyan-400 opacity-80"></div>

        </header>
    );
}

export default NavBar;
