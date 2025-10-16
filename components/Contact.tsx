import React from 'react';

// SVG Icons for better UX
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);


const Contact: React.FC = () => {
  return (
    <section id="contact" className="w-full max-w-5xl mx-auto animate-gallery-fade-in py-10">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-10">Get In Touch</h2>
      <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-8 md:p-12 border border-gray-700 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left side: Contact Details */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">NIVI TRADERS</h3>
            <div className="flex items-start">
              <LocationIcon />
              <p className="text-gray-300">Parvathi Kalyana Mandapam, <br/> Trichy Main Road, NAMAKKAL</p>
            </div>
            <div className="flex items-center">
              <PhoneIcon />
              <div>
                <a href="tel:+916383275701" className="text-gray-300 hover:text-white transition-colors">63832 75701</a>
                <span className="text-gray-500 mx-2">/</span>
                <a href="tel:+919791851578" className="text-gray-300 hover:text-white transition-colors">97918 51578</a>
              </div>
            </div>
            <div className="flex items-center">
              <MailIcon />
              <a href="mailto:nivitradersnamakkal@gmail.com" className="text-gray-300 hover:text-white transition-colors">nivitradersnamakkal@gmail.com</a>
              


              
            </div>
            <div className="flex items-center">
              
              <a href="carriercounselingfr@gmail.com" className="text-gray-300 hover:text-white transition-colors">Created by :  HGRD EDU TECH</a>
              


              
            </div>
          </div>

          {/* Right side: Map Button */}
          <div className="text-center md:text-right">
             <p className="text-gray-400 mb-4">Find us on Google Maps for directions.</p>
             <a 
                href="https://maps.app.goo.gl/g6rrC5ey12mMGX1R8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30"
              >
               View on Map
             </a>
          </div>

        </div>
      </div>
      <style>{`
        .animate-gallery-fade-in { 
          animation: fade-in 1s ease-out 1.2s forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Contact;