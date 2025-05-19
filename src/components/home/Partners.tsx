
import { useRef, useEffect } from 'react';

const partners = [
  { name: "Tech Corp", logo: "https://via.placeholder.com/150x50?text=TechCorp" },
  { name: "Digital Solutions", logo: "https://via.placeholder.com/150x50?text=DigitalSolutions" },
  { name: "Future Systems", logo: "https://via.placeholder.com/150x50?text=FutureSystems" },
  { name: "Innovate Learning", logo: "https://via.placeholder.com/150x50?text=InnovateLearning" },
  { name: "Code Excellence", logo: "https://via.placeholder.com/150x50?text=CodeExcellence" },
  { name: "Tech Minds", logo: "https://via.placeholder.com/150x50?text=TechMinds" },
];

const Partners = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Animation is handled by CSS
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Trusted by Industry Partners</h2>
        
        <div className="relative overflow-hidden">
          <div 
            ref={marqueeRef}
            className="flex gap-8 animate-[slide_30s_linear_infinite]"
            style={{
              width: "fit-content",
            }}
          >
            {/* First set */}
            {partners.map((partner, index) => (
              <div key={`a-${index}`} className="flex-shrink-0 h-16 w-40 bg-white rounded-lg shadow-sm flex items-center justify-center px-4">
                <img src={partner.logo} alt={partner.name} className="max-h-8 max-w-full" />
              </div>
            ))}
            
            {/* Duplicate set for seamless loop */}
            {partners.map((partner, index) => (
              <div key={`b-${index}`} className="flex-shrink-0 h-16 w-40 bg-white rounded-lg shadow-sm flex items-center justify-center px-4">
                <img src={partner.logo} alt={partner.name} className="max-h-8 max-w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
