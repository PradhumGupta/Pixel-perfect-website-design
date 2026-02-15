import svgPaths from "../../imports/svg-7s7k491406";

export default function Hero() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-12 md:py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 w-24 h-24 md:w-32 md:h-32 opacity-50">
        <div className="absolute inset-[-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 136 136">
            <g filter="url(#filter0_f_hero_1)">
              <circle cx="68" cy="68" fill="url(#paint0_radial_hero_1)" r="48" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="136" id="filter0_f_hero_1" width="136" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_1008" stdDeviation="10" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="matrix(3.99998 101.2 -1153.96 1014.13 61.2 13.1999)" gradientUnits="userSpaceOnUse" id="paint0_radial_hero_1" r="1">
                <stop stopColor="#494955" />
                <stop offset="1" stopColor="#141414" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Hero Content */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-['Poppins',sans-serif] font-semibold text-white leading-tight mb-6">
            Beautiful Landing Page
            <br />
            Design for You
          </h1>
          <p className="text-base md:text-lg text-[#9e9e9e] max-w-xl mx-auto px-4 font-['Poppins',sans-serif]">
            A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
          </p>
          <button className="mt-8 px-6 md:px-7 py-3 rounded-md text-white text-sm md:text-base font-['Poppins',sans-serif] bg-gradient-to-r from-[#FF9898] to-[#8054FF] hover:opacity-90 transition-opacity">
            Download Template
          </button>
        </div>

        {/* Dashboard Illustration */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-[#131415] rounded-3xl p-4 md:p-8 relative overflow-hidden">
            {/* Radial gradient background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-full max-w-lg h-full max-h-lg">
                <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 538 538">
                  <circle cx="269" cy="269" fill="url(#paint0_radial_hero_bg)" r="269" />
                  <defs>
                    <radialGradient cx="0" cy="0" gradientTransform="translate(269 269) rotate(90) scale(269)" gradientUnits="userSpaceOnUse" id="paint0_radial_hero_bg" r="1">
                      <stop stopColor="#222228" />
                      <stop offset="1" stopColor="#222228" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Dashboard cards and elements */}
            <div className="relative grid grid-cols-12 gap-3 md:gap-4 min-h-[300px] md:min-h-[400px]">
              {/* Left card */}
              <div className="col-span-5 bg-[#222228] rounded-2xl p-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="bg-[#313139] h-1.5 rounded-full w-3/4"></div>
                  <div className="bg-[#313139] h-1.5 rounded-full w-1/3"></div>
                  <div className="bg-[#313139] h-1.5 rounded-full w-1/4 mt-3"></div>
                  <div className="bg-[#313139] h-1.5 rounded-full w-1/2"></div>
                </div>
                <div className="bg-[#313139] rounded-md w-5 h-5 mt-auto"></div>
              </div>

              {/* Middle column */}
              <div className="col-span-4 space-y-3 md:space-y-4">
                <div className="bg-[#222228] rounded-2xl p-4 aspect-square flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="bg-[#313139] h-1.5 rounded-full w-3/4"></div>
                    <div className="bg-[#313139] h-1.5 rounded-full w-1/3"></div>
                  </div>
                  <div className="bg-[#313139] rounded-md w-5 h-5"></div>
                </div>
                <div className="bg-[#222228] rounded-2xl p-4 aspect-square flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="bg-[#313139] h-1.5 rounded-full w-3/4"></div>
                    <div className="bg-[#313139] h-1.5 rounded-full w-1/3"></div>
                  </div>
                  <div className="bg-[#313139] rounded-md w-5 h-5"></div>
                </div>
              </div>

              {/* Right column */}
              <div className="col-span-3 space-y-3 md:space-y-4">
                <div className="bg-[#222228] rounded-2xl p-4 h-48 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="bg-[#313139] h-1.5 rounded-full w-3/4"></div>
                    <div className="bg-[#313139] h-1.5 rounded-full w-1/3"></div>
                  </div>
                  <div className="bg-[#313139] rounded-md w-5 h-5"></div>
                </div>
                <div className="bg-[#222228] rounded-2xl p-4 aspect-square flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="bg-[#313139] h-1.5 rounded-full w-3/4"></div>
                    <div className="bg-[#313139] h-1.5 rounded-full w-1/3"></div>
                  </div>
                  <div className="bg-[#313139] rounded-md w-5 h-5"></div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
