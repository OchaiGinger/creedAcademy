
import { useRef, useEffect } from 'react';
import techCorpLogo from '@/assets/partners/techcorp-logo.png';
import digitalSolutionsLogo from '@/assets/partners/digital-solutions-logo.png';
import futureSystemsLogo from '@/assets/partners/future-systems-logo.png';
import innovateLearningLogo from '@/assets/partners/innovate-learning-logo.png';
import codeExcellenceLogo from '@/assets/partners/code-excellence-logo.png';
import techMindsLogo from '@/assets/partners/tech-minds-logo.png';

const partners = [
  { name: "Tech Corp", logo: techCorpLogo },
  { name: "Digital Solutions", logo: digitalSolutionsLogo },
  { name: "Future Systems", logo: futureSystemsLogo },
  { name: "Innovate Learning", logo: innovateLearningLogo },
  { name: "Code Excellence", logo: codeExcellenceLogo },
  { name: "Tech Minds", logo: techMindsLogo },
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
            className="flex gap-8 animate-slide"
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
