import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="text-center max-w-4xl mx-auto">
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4 animate-fade-in-down">
        Mr.SUVAI: The Authentic <span className="text-cyan-400">Taste of Nature</span>
      </h1>
      <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in-up">
        Discover our range of pure and natural products, crafted with care from the finest ingredients to bring you health and happiness.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
        <a href="#products" className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30">
          Explore Products
        </a>
        <a href="#contact" className="bg-transparent border-2 border-gray-400 hover:border-white hover:bg-white/10 text-white font-bold py-3 px-8 rounded-full transition-all duration-300">
          Contact Us
        </a>
      </div>
      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out 0.4s forwards; opacity: 0; }
        .animate-fade-in { animation: fade-in 1s ease-out 0.8s forwards; opacity: 0; }
      `}</style>
    </div>
  );
};

export default Hero;