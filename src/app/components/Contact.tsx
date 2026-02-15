export default function Contact() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left side - World Map Illustration */}
          <div className="relative h-64 md:h-96 lg:h-full min-h-[300px] flex items-center justify-center">
            <div className="w-full max-w-lg">
              <svg viewBox="0 0 554 369" fill="none" className="w-full h-auto">
                {/* Simplified world map illustration */}
                <g opacity="0.2">
                  <circle cx="180" cy="120" r="60" fill="#231F20" />
                  <circle cx="350" cy="180" r="80" fill="#231F20" />
                  <circle cx="250" cy="250" r="50" fill="#231F20" />
                  <path d="M100 150 Q200 100 300 150" stroke="#231F20" strokeWidth="2" fill="none" />
                  <path d="M200 200 Q300 180 400 220" stroke="#231F20" strokeWidth="2" fill="none" />
                </g>
              </svg>
            </div>
          </div>

          {/* Right side - Contact Form */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-['Poppins',sans-serif] font-semibold text-white text-center lg:text-left mb-4">
              Get In Touch
            </h2>
            <p className="text-base md:text-lg text-[#9e9e9e] font-['Poppins',sans-serif] mb-8 text-center lg:text-left leading-relaxed">
              A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
            </p>

            <form className="space-y-4">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-[#18181c] text-[#9e9e9e] px-6 md:px-7 py-3 rounded-md font-['Poppins',sans-serif] text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#8054FF]"
              />
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-[#18181c] text-[#9e9e9e] px-6 md:px-7 py-3 rounded-md font-['Poppins',sans-serif] text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#8054FF]"
              />
              <textarea
                placeholder="Message"
                rows={6}
                className="w-full bg-[#18181c] text-[#9e9e9e] px-6 md:px-7 py-3 rounded-md font-['Poppins',sans-serif] text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#8054FF] resize-none"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-[#FF9898] to-[#8054FF] text-white px-6 md:px-7 py-3 rounded-md text-sm md:text-base font-['Poppins',sans-serif] hover:opacity-90 transition-opacity w-full md:w-auto"
              >
                Get in Touch
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
