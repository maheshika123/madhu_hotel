export default function Footer() {
  return (
    <footer className="w-full bg-[#faf9f7] border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 lg:gap-20">
            {/* Column 1: Navigation Links */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-6 font-[var(--font-sans)] tracking-wide">
                Quick Links
              </h4>
              <nav className="flex flex-col space-y-3.5">
                <a 
                  href="#home" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Home
                </a>
                <a 
                  href="#about" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  About Us
                </a>
                <a 
                  href="#rooms" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Our Rooms
                </a>
                <a 
                  href="#services" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Services
                </a>
                <a 
                  href="#news" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  News
                </a>
                <a 
                  href="#contact" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Contact
                </a>
              </nav>
            </div>

            {/* Column 2: More Navigation Links */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-6 font-[var(--font-sans)] tracking-wide">
                Information
              </h4>
              <nav className="flex flex-col space-y-3.5">
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Spa
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Offers
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Media
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Services
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  News
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-[#c98f5a] font-[var(--font-sans)] text-base transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Terms & Condition
                </a>
              </nav>
            </div>

            {/* Column 3: Copyright */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-6 font-[var(--font-sans)] tracking-wide">
                Legal
              </h4>
              <div className="flex flex-col space-y-4">
                <p className="text-gray-700 font-[var(--font-sans)] text-base leading-relaxed">
                  © Copyright 2024 Hotel Madhu
                </p>
                <p className="text-gray-700 font-[var(--font-sans)] text-base leading-relaxed">
                  Template by{" "}
                  <a 
                    href="#" 
                    className="font-semibold text-[#c98f5a] hover:text-[#b87d47] hover:underline transition-all duration-200"
                  >
                   MC Digital Innovation
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Border Separator */}
        <div className="border-t border-gray-300"></div>

        {/* Footer Bottom Bar */}
        <div className="py-6 md:py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm font-[var(--font-sans)]">
              All rights reserved. Hotel Madhu
            </p>
            <div className="flex items-center gap-2 text-gray-600 text-sm font-[var(--font-sans)]">
              <span>Made with</span>
              <svg 
                className="w-4 h-4 text-[#c98f5a]" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <span>by Maheshika Devindya</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

