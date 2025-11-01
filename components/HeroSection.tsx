"use client";

import { useState } from "react";

export default function HeroSection() {
  const [checkIn, setCheckIn] = useState("Thu, 28 Mar 2024");
  const [checkOut, setCheckOut] = useState("Sat, 30 Mar 2024");
  const [rooms, setRooms] = useState("1 Room");
  const [guests, setGuests] = useState("2 Adults");

  return (
    <section className="relative w-full mt-[112px] py-8 md:py-12 lg:py-20 bg-white">
      {/* Content Container */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="relative flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Image with Text Overlay */}
          <div className="relative w-full lg:w-[60%] h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px]">
            <div
              className="w-full h-full rounded-lg shadow-2xl bg-cover bg-center bg-no-repeat relative overflow-hidden"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80)",
              }}
            >
              {/* Opacity Overlay */}
              <div className="absolute inset-0 bg-white/40 z-0"></div>
              
              {/* Text Overlay - Left Side */}
              <div className="absolute inset-0 flex items-center justify-start p-6 sm:p-8 md:p-12 lg:p-16 z-10">
                <div className="space-y-4 sm:space-y-6 text-left max-w-xl z-10">
                  <div className="space-y-3 sm:space-y-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-black leading-tight" style={{ fontFamily: 'var(--font-goudy)' }}>
                      Hotel Madhu Your
                      <br />
                      <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-black">
                        Gateway To Serenity.
                      </span>
                    </h1>
                  </div>
                  <button className="inline-flex items-center gap-2 bg-[#f5e6d3] hover:bg-[#ede0d0] text-gray-700 font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-colors duration-200 shadow-sm font-[var(--font-sans)] text-sm sm:text-base">
                    <span>Explore Rooms</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Check Availability Form - Sticky on desktop, below image on mobile */}
          <div className="w-full lg:w-[40%] lg:sticky lg:top-[160px] lg:h-fit z-20">
                <div className="bg-white rounded-2xl shadow-2xl p-5 sm:p-6 md:p-8">
                  <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-900 mb-5 sm:mb-6" style={{ fontFamily: 'var(--font-goudy)' }}>
                    Check Availability
                  </h2>

                  <div className="space-y-3 sm:space-y-4">
                    {/* Check-In */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 font-[var(--font-sans)]">
                        CHECK-IN
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full flex items-center justify-between bg-[#faf9f7] border border-gray-200 rounded-lg px-4 py-3 text-left hover:bg-[#f5f4f2] transition-colors"
                        >
                          <span className="text-gray-700 font-medium font-[var(--font-sans)]">
                            {checkIn}
                          </span>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#9ca3af"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Check-Out */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 font-[var(--font-sans)]">
                        CHECK-OUT
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full flex items-center justify-between bg-[#faf9f7] border border-gray-200 rounded-lg px-4 py-3 text-left hover:bg-[#f5f4f2] transition-colors"
                        >
                          <span className="text-gray-700 font-medium font-[var(--font-sans)]">
                            {checkOut}
                          </span>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#9ca3af"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Rooms */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 font-[var(--font-sans)]">
                        ROOMS
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full flex items-center justify-between bg-[#faf9f7] border border-gray-200 rounded-lg px-4 py-3 text-left hover:bg-[#f5f4f2] transition-colors"
                        >
                          <span className="text-gray-700 font-medium font-[var(--font-sans)]">{rooms}</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#9ca3af"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 font-[var(--font-sans)]">
                        GUESTS
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full flex items-center justify-between bg-[#faf9f7] border border-gray-200 rounded-lg px-4 py-3 text-left hover:bg-[#f5f4f2] transition-colors"
                        >
                          <span className="text-gray-700 font-medium font-[var(--font-sans)]">{guests}</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#9ca3af"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Check Availability Button */}
                    <button className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-[#f5e6d3] hover:bg-[#ede0d0] text-gray-800 font-medium px-6 py-3 rounded-lg transition-colors duration-200 shadow-sm font-[var(--font-sans)]">
                      <span>Check Availability</span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
        </div>
      </div>
    </section>
  );
}

