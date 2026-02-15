export default function TrialSection() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl md:rounded-[40px] overflow-hidden">
          {/* Gradient background with world map pattern */}
          <div 
            className="relative bg-gradient-to-br from-[#FF9898] to-[#8054FF] px-6 md:px-12 lg:px-16 py-12 md:py-16 lg:py-20"
            style={{
              backgroundImage: `
                linear-gradient(159.488deg, rgb(255, 152, 152) 14.731%, rgb(128, 84, 255) 86.327%),
                repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 40px, rgba(255,255,255,0.03) 41px),
                repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 40px, rgba(255,255,255,0.03) 41px)
              `
            }}
          >
            {/* Decorative gradient dots */}
            <div className="absolute top-8 left-1/4 w-6 h-6 md:w-8 md:h-8 opacity-50">
              <svg viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" fill="url(#paint0_radial_dot1)" fillOpacity="0.3" r="16" />
                <circle cx="16" cy="16" fill="url(#paint1_radial_dot1)" r="9" />
                <defs>
                  <radialGradient id="paint0_radial_dot1">
                    <stop stopColor="#FF9898" />
                    <stop offset="1" stopColor="#8054FF" />
                  </radialGradient>
                  <radialGradient id="paint1_radial_dot1">
                    <stop stopColor="#FF9898" />
                    <stop offset="1" stopColor="#8054FF" />
                  </radialGradient>
                </defs>
              </svg>
            </div>

            <div className="absolute bottom-12 right-1/3 w-6 h-6 md:w-8 md:h-8 opacity-50">
              <svg viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" fill="url(#paint0_radial_dot2)" fillOpacity="0.3" r="16" />
                <circle cx="16" cy="16" fill="url(#paint1_radial_dot2)" r="9" />
                <defs>
                  <radialGradient id="paint0_radial_dot2">
                    <stop stopColor="#FF9898" />
                    <stop offset="1" stopColor="#8054FF" />
                  </radialGradient>
                  <radialGradient id="paint1_radial_dot2">
                    <stop stopColor="#FF9898" />
                    <stop offset="1" stopColor="#8054FF" />
                  </radialGradient>
                </defs>
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl">
              <p className="text-lg md:text-xl text-white font-['Poppins',sans-serif] text-center md:text-left mb-4">
                Love our Our Tool?
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-['Poppins',sans-serif] font-semibold text-white mb-8 leading-tight text-center md:text-left">
                Feel Free to Join our 15 Days Free Trial
              </h2>
              <button className="bg-black text-white px-6 md:px-7 py-3 rounded-md text-sm md:text-base font-['Poppins',sans-serif] hover:bg-gray-900 transition-colors mx-auto md:mx-0 block">
                Download Template
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
