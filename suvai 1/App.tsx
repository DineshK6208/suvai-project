import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gray-900">
      {/* Background Image and Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.ibb.co/WZ7nkzn/OIP.jpg"
          alt="Jaggery powder on a wooden spoon with sugarcane in the background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen text-white">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center gap-16 md:gap-20 pt-32 pb-16 px-4">
          <Hero />
          <Gallery />
          <Contact />
        </main>
      </div>
    </div>
  );
};

export default App;