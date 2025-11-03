export default function ServicesSection() {
  const services = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="8" width="4" height="8" rx="1" />
          <rect x="17" y="8" width="4" height="8" rx="1" />
          <rect x="7" y="3" width="10" height="18" rx="1" />
        </svg>
      ),
      title: "Fitness Center",
      description: "Stay active during your stay with us at our fitness center, equipped with state-of-the-art equipment. Whether you prefer cardio workouts or strength training, our fitness center has everything you need to maintain your fitness routine. Additionally, our fitness center offers personal training services.",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      title: "Spa & Wellness",
      description: "Escape the hustle and bustle of the city. With serene surroundings and expert guidance, our spa offers a rejuvenating experience. Relax your mind and body with our range of therapeutic treatments and wellness programs designed to restore your inner balance.",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      ),
      title: "Restaurant",
      description: "Indulge in culinary excellence at our award-winning restaurant. Whether you're looking for a casual meal or a romantic dinner, our restaurant offers a diverse menu to satisfy every palate. Our skilled chefs use only the finest ingredients to create memorable dining experiences.",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 9V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2" />
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 15h.01M12 15h.01M16 15h.01" />
        </svg>
      ),
      title: "Event Spaces",
      description: "Host your next event or meeting at Hotel Madhu in our versatile event spaces. Our dedicated staff will ensure that every detail is taken care of, so you can focus on hosting a successful event. Additionally, our event spaces are equipped with the latest audiovisual technology to enhance your presentations.",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      ),
      title: "Free Wi-Fi",
      description: "Stay connected during your stay with complimentary high-speed Wi-Fi throughout the hotel. Whether you need to catch up on work or stay in touch with loved ones, our Wi-Fi ensures that you're always connected. Additionally, our Wi-Fi network is secure and reliable, so you can browse the internet with peace of mind.",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      title: "Swimming Pool",
      description: "Take a refreshing dip in our pristine swimming pool or simply relax by the poolside. Perfect for unwinding after a day of business meetings or sightseeing. With poolside service available, you can enjoy your favorite drinks and light snacks while soaking up the sun.",
    },
  ];

  const accentColor = "#c98f5a"; // Light orange/peach color

  return (
    <section id="services" className="w-full py-16 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Main Title */}
        <div className="mb-10 sm:mb-12 md:mb-16 text-center">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-gray-800 leading-tight px-4"
            style={{ fontFamily: 'var(--font-goudy)' }}
          >
            Our Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300"
            >
              {/* Icon with circular background */}
              <div className="mb-6 relative w-20 h-20 flex items-center justify-center">
                {/* Background glow */}
                <div
                  className="absolute w-full h-full rounded-full opacity-20"
                  style={{ backgroundColor: accentColor }}
                />
                {/* Icon */}
                <div className="relative z-10" style={{ color: accentColor }}>
                  {service.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4 font-[var(--font-sans)]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow font-[var(--font-sans)] text-sm md:text-base">
                {service.description}
              </p>

              {/* Read More Link */}
              <a
                href="#"
                className="inline-flex items-center gap-2 font-medium transition-colors duration-200 group font-[var(--font-sans)]"
                style={{ color: accentColor }}
              >
                <span>Read More</span>
                <svg
                  width="16"
                  height="16"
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
          ))}
        </div>
      </div>
    </section>
  );
}

