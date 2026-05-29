import React from 'react';
import { globalBrands } from '../data/mock';
import { motion } from 'framer-motion';

const Brands = () => {
  return (
    <section className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Associated <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Global Brands</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Partnering with world-leading lighting manufacturers to deliver excellence
          </p>
        </div>
      </div>

      {/* Scrolling Brand Marquee */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-900 to-transparent z-10"></div>

        {/* Scrolling Container */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex space-x-16 py-8"
            animate={{
              x: [0, -1920]
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear'
              }
            }}
          >
            {/* Duplicate brands for seamless loop */}
            {[...globalBrands, ...globalBrands, ...globalBrands].map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex-shrink-0 w-48 h-24 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 flex items-center justify-center group hover:border-amber-500/50 transition-all duration-300 cursor-pointer"
              >
                <span className="text-gray-400 group-hover:text-amber-500 font-semibold text-lg transition-colors duration-300">
                  {brand.logo}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Brand Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { value: '30+', label: 'Global Partners' },
            { value: '100%', label: 'Authentic Products' },
            { value: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700"
            >
              <h3 className="text-5xl font-bold text-amber-500 mb-2">{stat.value}</h3>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
