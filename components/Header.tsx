import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="py-6 px-8 sm:px-16 absolute top-0 left-0 right-0 z-20">
      <div className="container mx-auto">
        <nav className="flex items-center justify-between">
          <div>
            <a href="#">
              <img src="https://i.ibb.co/zTbvzYwm/Picsart-25-10-16-12-50-54-331-1.png" alt="Mr.SUVAI Logo" className="h-12 w-13" />
            </a>
          </div>
          <ul className="hidden md:flex items-center space-x-8 font-medium">
            <li>
              <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Home</a>
            </li>
            <li>
              <a href="#products" className="hover:text-cyan-400 transition-colors duration-300">Products</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-400 transition-colors duration-300">Contact</a>
            </li>
          </ul>
          <button 
            className="md:hidden p-2 rounded-md hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </nav>
        {isMenuOpen && (
           <div className="md:hidden mt-4 bg-gray-900/80 backdrop-blur-sm rounded-lg p-4">
             <ul className="flex flex-col items-center space-y-4 font-medium">
              <li><a href="#" className="hover:text-cyan-400 transition-colors duration-300">Home</a></li>
              <li><a href="#products" className="hover:text-cyan-400 transition-colors duration-300">Products</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors duration-300">Contact</a></li>
             </ul>
           </div>
        )}
      </div>
    </header>
  );
};

export default Header;