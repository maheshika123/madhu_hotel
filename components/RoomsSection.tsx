export default function RoomsSection() {
  const roomImages = [
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
  ];

  return (
    <section id="rooms" className="w-full pt-8 md:pt-12 lg:pt-16 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Header with Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12">
          <h3 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-black leading-tight"
            style={{ fontFamily: 'var(--font-goudy)' }}
          >
            Explore Our Rooms
          </h3>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 bg-[#f5e6d3] hover:bg-[#ede0d0] text-gray-700 font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-colors duration-200 shadow-sm font-[var(--font-sans)] text-sm sm:text-base"
          >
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
          </a>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {roomImages.map((image, index) => (
            <div
              key={index}
              className="relative h-56 sm:h-64 md:h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            >
              <div 
                className="w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${image})`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

