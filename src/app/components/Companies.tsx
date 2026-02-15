import svgPaths from "../../imports/svg-7s7k491406";

function CompanyLogo({ id }: { id: string }) {
  const logos = {
    google: [svgPaths.p177eb100, svgPaths.p17e4bb80, svgPaths.p33f37030, svgPaths.p33a21ec0, svgPaths.p22da26e0],
    facebook: [svgPaths.p9ca3b80, svgPaths.p2ef99470, svgPaths.p35c98400, svgPaths.p1a9e8d80, svgPaths.p1976e200, svgPaths.p1853ca80, svgPaths.p8278800],
    uber: [svgPaths.p22a6b700, svgPaths.p16f5a1f0, svgPaths.p2600da00, svgPaths.p2f992a00],
    apple: [svgPaths.p20535200, svgPaths.p33b85d00, svgPaths.p33afec00, svgPaths.p2301ea00, svgPaths.p1322ab00],
    amazon: [svgPaths.p241c9320, svgPaths.p2e278900, svgPaths.p12ff4e00, svgPaths.p29bfb80, svgPaths.p1706c000],
    spotify: [svgPaths.p25e3da00, svgPaths.pa9f83f0, svgPaths.p3daab0b0, svgPaths.p30750900, svgPaths.pe1c0200],
  };

  const paths = logos[id as keyof typeof logos] || logos.google;

  return (
    <div className="bg-black rounded-xl p-6 md:p-8 flex items-center justify-center min-h-[80px] md:min-h-[92px]">
      <svg className="w-full h-10 md:h-12" viewBox="0 0 100 40" fill="none" preserveAspectRatio="xMidYMid meet">
        {paths.map((path, idx) => (
          <path key={idx} d={path} fill="#3B3B42" />
        ))}
      </svg>
    </div>
  );
}

export default function Companies() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-12 md:py-20 bg-[#18181c]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-['Poppins',sans-serif] font-semibold text-white text-center mb-12 md:mb-16">
          Companies we Worked
          <br />
          With in Since 2015
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          <CompanyLogo id="google" />
          <CompanyLogo id="facebook" />
          <CompanyLogo id="uber" />
          <CompanyLogo id="apple" />
          <CompanyLogo id="amazon" />
          <CompanyLogo id="spotify" />
        </div>
      </div>
    </section>
  );
}
