import { useNavigate } from "react-router";
import svgPaths from "../../imports/svg-7s7k491406";

export default function Header() {
  const navigate = useNavigate();
  return (
    <header className="w-full px-4 md:px-8 lg:px-16 py-6 md:py-8 flex items-center justify-between">
      {/* Logo */}
      <div className="w-24 md:w-32 h-auto">
        <svg className="w-full h-auto" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 131.979 33.8426">
          <g id="Group 127">
            <g id="Squid">
              <path d={svgPaths.p57b3400} fill="white" />
              <path d={svgPaths.p14ec3fc0} fill="white" />
              <path d={svgPaths.pcbcae00} fill="white" />
              <path d={svgPaths.p20dfaa80} fill="white" />
              <path d={svgPaths.p3438e080} fill="white" />
            </g>
            <path d={svgPaths.p3395be00} fill="white" id="Vector" />
          </g>
        </svg>
      </div>

      {/* CTA Button */}
      <div className="flex gap-4 align-middle">
        <div className="text-2xs font-['Poppins',sans-serif] hover:bg-gray-900 border-12 border-transparent rounded-xl cursor-pointer" 
          onClick={() => navigate('/login')}>Login</div>
      <button className="px-6 md:px-7 py-3 rounded-md text-white text-sm md:text-base font-['Poppins',sans-serif] bg-gradient-to-r from-[#FF9898] to-[#8054FF] hover:opacity-90 transition-opacity cursor-pointer" 
        onClick={() => navigate('/signup')}>
        Get Started
      </button>
      </div>
    </header>
  );
}
