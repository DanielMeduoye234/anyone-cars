"use client";

import React from "react";
import { motion } from "framer-motion";

const BrandSlider = () => {
  // Automobile brand logos - using placeholder URLs from logo aggregator sites
  const brands = [
    {
      name: "Mercedes-Benz",
      logo: "https://cdn.worldvectorlogo.com/logos/mercedes-benz-9.svg",
    },
    {
      name: "BMW",
      logo: "https://cdn.worldvectorlogo.com/logos/bmw.svg",
    },
    {
      name: "Audi",
      logo: "https://cdn.worldvectorlogo.com/logos/audi-11.svg",
    },
    {
      name: "Toyota",
      logo: "https://cdn.worldvectorlogo.com/logos/toyota-6.svg",
    },
    {
      name: "Honda",
      logo: "https://cdn.worldvectorlogo.com/logos/honda-2.svg",
    },
    {
      name: "Ford",
      logo: "https://cdn.worldvectorlogo.com/logos/ford-6.svg",
    },
    {
      name: "Volkswagen",
      logo: "https://cdn.worldvectorlogo.com/logos/volkswagen-1.svg",
    },
    {
      name: "Porsche",
      logo: "https://cdn.worldvectorlogo.com/logos/porsche-3.svg",
    },
    {
      name: "Tesla",
      logo: "https://cdn.worldvectorlogo.com/logos/tesla-9.svg",
    },
    {
      name: "Lexus",
      logo: "https://cdn.worldvectorlogo.com/logos/lexus-2.svg",
    },
  ];

  // Duplicate the brands array for seamless infinite scroll
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section className="w-full py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-[1296px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Trusted by Leading Brands
          </h2>
          <p className="text-gray-600 text-lg">
            We partner with the world's most prestigious automobile
            manufacturers
          </p>
        </div>

        {/* Scrolling Container */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

          {/* Infinite Scroll Animation */}
          <motion.div
            className="flex gap-16"
            animate={{
              x: [0, -50 * brands.length + "%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {duplicatedBrands.map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex-shrink-0 w-32 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandSlider;
