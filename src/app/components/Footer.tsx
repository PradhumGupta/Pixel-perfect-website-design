import svgPaths from "../../imports/svg-7s7k491406";

export default function Footer() {
  return (
    <footer className="w-full bg-[#18181c] mt-12 md:mt-20">
      {/* Main Footer Content */}
      <div className="w-full px-4 md:px-8 lg:px-16 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {/* Logo and Description */}
            <div>
              <div className="w-32 h-auto mb-6">
                <svg className="w-full h-auto" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 131.979 33.8426">
                  <g>
                    <g>
                      <path d={svgPaths.p57b3400} fill="white" />
                      <path d={svgPaths.p14ec3fc0} fill="white" />
                      <path d={svgPaths.pcbcae00} fill="white" />
                      <path d={svgPaths.p20dfaa80} fill="white" />
                      <path d={svgPaths.p3438e080} fill="white" />
                    </g>
                    <path d={svgPaths.p3395be00} fill="white" />
                  </g>
                </svg>
              </div>
              <p className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] leading-relaxed">
                A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
              </p>
            </div>

            {/* Sections Column 1 */}
            <div>
              <h3 className="text-white font-['Poppins',sans-serif] font-semibold mb-4 text-base md:text-lg">
                Sections
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section One</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section Two</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section Tree</a></li>
              </ul>
            </div>

            {/* Sections Column 2 */}
            <div>
              <h3 className="text-white font-['Poppins',sans-serif] font-semibold mb-4 text-base md:text-lg">
                Sections
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section One</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section Two</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section Tree</a></li>
              </ul>
            </div>

            {/* Sections Column 3 */}
            <div>
              <h3 className="text-white font-['Poppins',sans-serif] font-semibold mb-4 text-base md:text-lg">
                Sections
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section One</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section Two</a></li>
                <li><a href="#" className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] hover:text-white transition-colors">Section Tree</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full bg-black px-4 md:px-8 lg:px-16 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#9e9e9e] font-['Poppins',sans-serif]">
            All Rights Reserved Inkyy.com 2022
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 bg-[#18181c] rounded-2xl flex items-center justify-center hover:bg-[#222228] transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 18.7771 14.4086" fill="none">
                <path d={svgPaths.p29e79680} fill="white" />
              </svg>
            </a>
            <a href="#" className="w-10 h-10 bg-[#18181c] rounded-2xl flex items-center justify-center hover:bg-[#222228] transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 15.0606 14.4086" fill="none">
                <path d={svgPaths.p30624b80} fill="white" />
              </svg>
            </a>
            <a href="#" className="w-10 h-10 bg-[#18181c] rounded-2xl flex items-center justify-center hover:bg-[#222228] transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 18.3705 15.1568" fill="none">
                <path d={svgPaths.p39f00500} fill="white" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
