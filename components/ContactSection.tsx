"use client";

import { useState } from "react";

export default function ContactSection() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const accentColor = "#c98f5a"; // Light peach/beige color

  return (
    <section id="contact" className="w-full py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Main Title */}
        <div className="mb-10 sm:mb-12 md:mb-16 text-center">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-gray-800 leading-tight px-4"
            style={{ fontFamily: 'var(--font-goudy)' }}
          >
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12 lg:gap-16">
          {/* Column 1: About Madhu */}
          <div>
            {/* Logo/Brand */}
            <div className="flex items-center gap-2 mb-4">
              <div
                className="text-4xl font-bold leading-none"
                style={{
                  color: accentColor,
                  textShadow: "0 2px 8px rgba(201, 143, 90, 0.3)",
                }}
              >
                M
              </div>
              <span 
                className="text-2xl font-normal text-gray-900"
                style={{ fontFamily: 'var(--font-goudy)' }}
              >
                MADHU
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-700 leading-relaxed font-[var(--font-sans)] text-base">
              Welcome to Hotel Madhu, where comfort meets tranquility. Nestled in the heart of a bustling city, our hotel offers a peaceful retreat for both.
            </p>
          </div>

          {/* Column 2: Join Our Newsletter */}
          <div className="pr-0 lg:pr-8">
            <h3 
              className="text-2xl md:text-3xl font-normal text-gray-900 mb-2"
              style={{ fontFamily: 'var(--font-goudy)' }}
            >
              Join Our Newsletter
            </h3>
            <p className="text-gray-700 mb-6 font-[var(--font-sans)] text-sm md:text-base">
              Sign up to our newsletter to receive latest news.
            </p>

            {/* Input Fields */}
            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 focus:ring-[#c98f5a] text-gray-700 placeholder-gray-400 font-[var(--font-sans)]"
              />
              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 focus:ring-[#c98f5a] text-gray-700 placeholder-gray-400 font-[var(--font-sans)]"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 focus:ring-[#c98f5a] text-gray-700 placeholder-gray-400 font-[var(--font-sans)]"
              />
            </div>

            {/* Subscribe Button */}
            <button
              className="w-full inline-flex items-center justify-center gap-2 bg-[#f5e6d3] hover:bg-[#ede0d0] text-gray-700 font-medium px-6 py-3 rounded-lg transition-colors duration-200 shadow-sm font-[var(--font-sans)]"
              style={{ backgroundColor: accentColor + "20" }}
            >
              <span>Subscribe Newsletter</span>
              <svg
                width="16"
                height="16"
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

          {/* Column 3: Our Info & Social Share */}
          <div className="mt-8 md:mt-0 lg:pl-8">
            {/* Our Info */}
            <div className="mb-8">
              <h3 
                className="text-2xl md:text-3xl font-normal text-gray-900 mb-6"
                style={{ fontFamily: 'var(--font-goudy)' }}
              >
                Our Info
              </h3>

              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="flex-shrink-0 mt-1"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div className="text-gray-700 font-[var(--font-sans)] text-sm md:text-base leading-relaxed">
                    <div>Madhu hotel & resort</div>
                    <div>123 Serenity Avenue</div>
                    <div>Tranquil City, Peaceful State</div>
                    <div>Relaxingland</div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span className="text-gray-700 font-[var(--font-sans)] text-sm md:text-base">
                    (93) 123 456 6789
                  </span>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span className="text-gray-700 font-[var(--font-sans)] text-sm md:text-base">
                    yourinfo@yourmail.com
                  </span>
                </div>
              </div>
            </div>

            {/* Social Share */}
            <div>
              <h3 
                className="text-2xl md:text-3xl font-normal text-gray-900 mb-4"
                style={{ fontFamily: 'var(--font-goudy)' }}
              >
                Social Share
              </h3>
              <div className="flex items-center gap-4">
                {/* Facebook */}
                <a href="#" aria-label="Facebook">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={accentColor}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Pinterest */}
                <a href="#" aria-label="Pinterest">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={accentColor}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.84 3.05 8.97 7.35 10.61-.08-.69-.14-1.74.03-2.49.16-.72 1.03-4.84 1.03-4.84s-.27-.54-.27-1.34c0-1.25.73-2.19 1.63-2.19.77 0 1.14.58 1.14 1.27 0 .77-.49 1.92-.74 2.99-.21.89.45 1.61 1.32 1.61 1.58 0 2.8-1.66 2.8-4.07 0-2.13-1.53-3.62-3.72-3.62-2.53 0-4.01 1.9-4.01 3.86 0 .75.29 1.56.65 2.01.07.09.08.17.06.26-.06.24-.2.75-.23.86-.03.13-.1.16-.23.1-1.13-.53-1.84-2.18-1.84-3.5 0-2.85 2.07-5.47 5.97-5.47 3.14 0 5.58 2.24 5.58 5.23 0 3.12-1.97 5.63-4.69 5.63-.92 0-1.78-.48-2.08-1.56 0 0-.45 1.73-.56 2.15-.2.77-.75 1.74-1.12 2.33.84.26 1.73.4 2.63.4 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </a>

                {/* Twitter */}
                <a href="#" aria-label="Twitter">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={accentColor}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a href="#" aria-label="LinkedIn">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={accentColor}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a href="#" aria-label="YouTube">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={accentColor}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

