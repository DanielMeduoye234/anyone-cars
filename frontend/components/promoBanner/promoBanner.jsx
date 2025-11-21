"use client";

import React from "react";
import Image from "next/image";

const PromoBanner = () => {
  return (
    <section className="w-full py-10 md:py-12 px-4 flex justify-center">
      <div className="relative w-full max-w-[1296px] min-h-[415px] rounded-[32px] overflow-hidden flex flex-col justify-center">
        <Image
          src="/promo.png"
          alt="Promo Background"
          fill
          className="object-cover z-0"
          priority
        />

        {/* Content Overlay */}
        <div className="relative z-10 px-6 py-12 md:px-16 lg:px-24 w-full">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-sans leading-tight">
              Enjoy every mile with <br className="hidden md:block" /> adorable
              companionship.
            </h2>
            <p className="text-white/90 text-lg mb-8 font-sans leading-relaxed">
              Discover hidden gems and scenic routes with the freedom of your
              own car. Our reliable service ensures you can focus on making
              memories, mile after mile.
            </p>

            {/* Search Input */}
            <div className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0 max-w-md shadow-lg">
              <input
                type="text"
                placeholder="City"
                className="flex-1 px-4 py-3 sm:py-2 text-gray-700 outline-none bg-transparent font-sans text-center sm:text-left"
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-md w-full sm:w-auto">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
