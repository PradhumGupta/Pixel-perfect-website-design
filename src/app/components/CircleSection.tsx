import imgEllipse9 from "../../assets/60cab0e9c4a7483d5ed6cd85cd1f13ac10282ff5.png";
import imgEllipse10 from "../../assets/4b0f7d937532e2dbdb02338644f2e908965c75c7.png";
import imgEllipse11 from "../../assets/1fe158899cc9d166fccb1ac0f943ac3178774cd4.png";

export default function CircleSection() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-12 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-['Poppins',sans-serif] font-semibold text-white mb-4">
            We're here to guide and help you at all times
          </h2>
          <p className="text-sm md:text-xl lg:text-3xl font-['Poppins',sans-serif] text-white mb-2">A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem</p>
        </div>
        {/* Circular rings with images */}
        <div className="relative flex items-center justify-center min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
          {/* Concentric circles */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-full h-full max-w-2xl max-h-2xl" viewBox="0 0 678 678" fill="none">
              <circle cx="339" cy="339" fill="#18181C" r="64.5714" />
              <circle cx="339" cy="339" r="129.719" stroke="#222228" fill="none" />
              <circle cx="339" cy="339" r="189.986" stroke="#222228" fill="none" />
              <circle cx="339" cy="339" r="254.557" stroke="#222228" fill="none" />
              <circle cx="339" cy="339" opacity="0.5" r="338.5" stroke="#222228" fill="none" />
            </svg>
          </div>

          {/* Profile images positioned around circles */}
          <div className="relative w-full max-w-2xl aspect-square">
            <img 
              src={imgEllipse9} 
              alt="" 
              className="absolute w-12 h-12 md:w-16 md:h-16 rounded-full"
              style={{ top: '15%', left: '50%', transform: 'translateX(-50%)' }}
            />
            <img 
              src={imgEllipse10} 
              alt="" 
              className="absolute w-12 h-12 md:w-16 md:h-16 rounded-full"
              style={{ top: '50%', right: '10%', transform: 'translateY(-50%)' }}
            />
            <img 
              src={imgEllipse11} 
              alt="" 
              className="absolute w-12 h-12 md:w-16 md:h-16 rounded-full"
              style={{ bottom: '15%', left: '20%' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
