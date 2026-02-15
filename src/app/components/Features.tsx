import svgPaths from "../../imports/svg-7s7k491406";

function FeatureCard({ icon }: { icon: string }) {
  return (
    <div className="bg-[#18181c] rounded-2xl p-6 md:p-8 flex flex-col items-center text-center">
      <div className="w-20 h-20 md:w-26 md:h-26 rounded-full bg-[#222228] flex items-center justify-center mb-6">
        {icon === "3d" && (
          <svg className="w-10 h-10 md:w-11 md:h-11" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 44.7819 45.9603">
            <path d={svgPaths.p17003380} fill="white" />
          </svg>
        )}
        {icon === "box" && (
          <svg className="w-10 h-10 md:w-11 md:h-11" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 44 46.0001">
            <path d={svgPaths.p32c97fc0} fill="white" />
          </svg>
        )}
        {icon === "layers" && (
          <svg className="w-10 h-10 md:w-11 md:h-11" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 44 43.4844">
            <path d={svgPaths.pb5e9040} fill="white" />
          </svg>
        )}
        {icon === "cube" && (
          <svg className="w-10 h-10 md:w-11 md:h-11" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 44.9964 45.9998">
            <path d={svgPaths.pe812000} fill="white" />
          </svg>
        )}
        {icon === "doc" && (
          <svg className="w-10 h-10 md:w-11 md:h-11" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 44.0001 45">
            <path d={svgPaths.p1fda8400} fill="white" />
          </svg>
        )}
        {icon === "grid" && (
          <svg className="w-10 h-10 md:w-11 md:h-11" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 43.9999 44.6574">
            <path d={svgPaths.p3496ac00} fill="white" />
          </svg>
        )}
      </div>
      <h3 className="text-lg md:text-xl font-['Poppins',sans-serif] font-semibold text-white mb-4">
        Fully Customizable
      </h3>
      <p className="text-sm md:text-base text-[#9e9e9e] font-['Poppins',sans-serif] leading-relaxed">
        A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-['Poppins',sans-serif] font-semibold text-white text-center mb-6">
            Feature Boxes
          </h2>
          <p className="text-base md:text-lg text-[#9e9e9e] max-w-xl mx-auto font-['Poppins',sans-serif] leading-relaxed">
            A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <FeatureCard icon="3d" />
          <FeatureCard icon="box" />
          <FeatureCard icon="layers" />
          <FeatureCard icon="cube" />
          <FeatureCard icon="doc" />
          <FeatureCard icon="grid" />
        </div>
      </div>
    </section>
  );
}
