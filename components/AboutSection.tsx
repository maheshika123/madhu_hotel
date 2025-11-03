export default function AboutSection() {
  return (
    <section id="about" className="w-full pt-16 md:pt-20 lg:pt-24 pb-8 md:pb-12 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Main Title */}
        <div className="mb-8 md:mb-12 text-center">
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-normal text-gray-800 leading-tight"
            style={{ fontFamily: 'var(--font-goudy)' }}
          >
            Madhu: Your Gateway
            <br />
            To Serenity
          </h2>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6 mb-16 md:mb-20 items-start">
          {/* Left Column */}
          <div className="w-full lg:w-[62%] flex flex-col gap-6 mt-8 md:mt-12">
            {/* Text Block - Aligned with top bed image */}
            <div>
              <p className="text-gray-700 leading-relaxed mb-6 font-[var(--font-sans)] text-base md:text-lg">
                Welcome to Hotel Madhu, where comfort meets tranquility. Nestled in the heart of a bustling city, 
                our hotel offers a peaceful retreat for both business and leisure travelers. With modern amenities, 
                and a warm, inviting atmosphere, we strive to make your stay with us.
              </p>
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-gray-800 hover:text-gray-900 font-medium font-[var(--font-sans)] transition-colors duration-200 group"
              >
                <span>Read About Us</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:translate-x-1 transition-transform duration-200"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>

            {/* Bottom Pool Image */}
            <div className="relative h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-lg">
              <div 
                className="w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80)",
                }}
              />
            </div>
          </div>

          {/* Right Column - Two Stacked Images */}
          <div className="w-full lg:w-[35%] flex flex-col gap-6">
            {/* Top Image - Bedroom */}
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-lg">
              <div 
                className="w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url(https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80)",
                }}
              />
            </div>
            {/* Bottom Image - Person on bed */}
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-lg">
              <div 
                className="w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12 mb-12 md:mb-16 lg:mb-20">
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2" style={{ color: '#c98f5a' }}>
              25k
            </div>
            <div className="text-xs sm:text-sm md:text-base text-gray-600 font-[var(--font-sans)] font-medium">
              Happy Clients
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2" style={{ color: '#c98f5a' }}>
              160
            </div>
            <div className="text-xs sm:text-sm md:text-base text-gray-600 font-[var(--font-sans)] font-medium">
              Total Rooms
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2" style={{ color: '#c98f5a' }}>
              28
            </div>
            <div className="text-xs sm:text-sm md:text-base text-gray-600 font-[var(--font-sans)] font-medium">
              Awards Won
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2" style={{ color: '#c98f5a' }}>
              100
            </div>
            <div className="text-xs sm:text-sm md:text-base text-gray-600 font-[var(--font-sans)] font-medium">
              Team Members
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

