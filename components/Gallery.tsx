import React from 'react';

const Gallery: React.FC = () => {
  const items = [
    {
      title: 'Gundu vellam',
      imageUrl: 'https://i.ibb.co/XfxPtJZ2/panai-vellam.jpg',
      description: 'A natural sweetener from pure sugarcane juice. Easily soluble, it is a healthy alternative to sugar and perfect for porridges, milk, juices, and desserts.'
    },
    {
      title: 'Premium Tea Powder',
      imageUrl: 'https://i.ibb.co/hx37jbG8/1f0c23828988a52f77ff7dabd8afddce.jpg',
      description: 'A rich and aromatic blend of the finest tea leaves, perfectly granulated to deliver a strong and refreshing cup every time. Ideal for starting your day.'
    },
     {
      title: 'Jaggery Powder ',
      imageUrl: 'https://i.ibb.co/WZ7nkzn/OIP.jpg',
      description: 'This is a natural sweetener made from pure sugarcane juice, rich in minerals and nutrients. It adds a delicious, earthy sweetness to your food and drinks. Unlike refined sugar, it’s unprocessed and full of health benefits. Perfect for making traditional sweets, beverages, and everyday cooking.'
    }
  ];

  return (
    <section id="products" className="w-full max-w-7xl mx-auto animate-gallery-fade-in">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-10">Discover Our Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((item, index) => (
          <div key={index} className="bg-gray-800/50 backdrop-blur-md rounded-lg overflow-hidden group transition-all duration-300 hover:bg-gray-800/70 hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:-translate-y-2 border border-gray-700">
            <div className="overflow-hidden">
              <img src={item.imageUrl} alt={item.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-cyan-400 mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.description}</p>
            </div>
          </div>
        ))}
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

export default Gallery;