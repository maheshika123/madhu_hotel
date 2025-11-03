export default function BlogsSection() {
  const blogPosts = [
    {
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      category: "Hotels",
      title: "A Day In The Life Of A Hotel Madhu Guest",
      date: "22 Feb, 2024",
    },
    {
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      category: "Activities",
      title: "Guide To Seasonal Activities In The City",
      date: "22 Feb, 2024",
    },
    {
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
      category: "Hotels",
      title: "A Look Inside Hotel Madhu's Suites",
      date: "22 Feb, 2024",
    },
    {
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      category: "Hotels",
      title: "Why Hotel Madhu Is The Perfect Staycation Destination",
      date: "22 Feb, 2024",
    },
    {
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      category: "Hotels",
      title: "The Benefits Of Booking Directly With Hotel Madhu",
      date: "22 Feb, 2024",
    },
  ];

  return (
    <section id="news" className="w-full py-16 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Main Title */}
        <div className="mb-10 sm:mb-12 md:mb-16 text-center">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-gray-800 leading-tight px-4"
            style={{ fontFamily: 'var(--font-goudy)' }}
          >
            Our Blogs & Events
          </h2>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 ${
                index === 3 ? "lg:col-span-2" : ""
              } ${index === 4 ? "lg:col-span-1" : ""}`}
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-72 overflow-hidden bg-gray-200">
                <div 
                  className="w-full h-full bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${post.image})`,
                  }}
                />
                
                {/* Category Tag - Top Left */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 font-[var(--font-sans)]">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <h3 
                  className="text-xl md:text-2xl font-normal text-gray-900 mb-3 leading-tight"
                  style={{ fontFamily: 'var(--font-goudy)' }}
                >
                  {post.title}
                </h3>

                {/* Date with Clock Icon */}
                <div className="flex items-center gap-2 text-gray-600 text-sm font-[var(--font-sans)]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{post.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

