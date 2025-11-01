"use client";

import { useState } from "react";

export default function MainNavbar() {
  const [searchValue, setSearchValue] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    "Home",
    "About Us",
    "Rooms",
    "Services",
    "News",
    "Contact",
  ];

  const logoColor = "#c98f5a"; // Light brown/orange color

  return (
    <nav className="w-full fixed top-[48px] sm:top-[48px] left-0 right-0 z-50">
      {/* Fully transparent navbar */}
      <div className="bg-transparent backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 max-w-7xl">
          <div className="flex items-center justify-between">
            {/* Logo - Left */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Stylized M with gradient effect */}
              <div className="relative">
                <div
                  className="text-3xl sm:text-4xl font-bold leading-none"
                  style={{
                    color: logoColor,
                    textShadow: "0 2px 8px rgba(201, 143, 90, 0.3)",
                    filter: "drop-shadow(0 2px 4px rgba(201, 143, 90, 0.2))",
                  }}
                >
                  M
                </div>
              </div>
              <span className="text-lg sm:text-xl font-semibold text-gray-800 tracking-wide">
                Madhu
              </span>
            </div>

            {/* Navigation Links - Center */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200 text-sm tracking-wide"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Search Bar - Right */}
            <div className="relative hidden lg:block">
              <div className="relative flex items-center bg-[#f5f4f2] rounded-full px-4 py-2 w-48 focus-within:ring-2 focus-within:ring-opacity-50 focus-within:ring-[#c98f5a] transition-all hover:bg-[#edece9]">
                <input
                  type="text"
                  placeholder="Search here..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="bg-transparent border-none outline-none text-gray-600 placeholder-gray-400 text-sm flex-1 pr-3"
                />
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="flex-shrink-0 cursor-pointer"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700 focus:outline-none p-2"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              {/* Mobile Search */}
              <div className="mb-4">
                <div className="relative flex items-center bg-[#f5f4f2] rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-opacity-50 focus-within:ring-[#c98f5a]">
                  <input
                    type="text"
                    placeholder="Search here..."
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="bg-transparent border-none outline-none text-gray-600 placeholder-gray-400 text-sm flex-1 pr-3"
                  />
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#9ca3af"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="flex-shrink-0 cursor-pointer"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200 text-base py-2"
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

