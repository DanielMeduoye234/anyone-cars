"use client";

import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";

const Download = () => {
  return (
    <section className="w-full py-12 md:py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="max-w-[1296px] mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">
          {/* Left Column: Text & Buttons */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-6 font-sans leading-[1.1] tracking-tight">
                Download our{" "}
                <span className="bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C] bg-clip-text text-transparent">
                  mobile app
                </span>
              </h2>
              <p className="text-gray-600 text-base md:text-lg lg:text-xl mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed font-medium">
                Get exclusive access to our premium fleet, manage your bookings
                on the go, and unlock special mobile-only discounts. Experience
                the freedom of the road right from your pocket.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                {/* App Store Button */}
                <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center justify-center gap-4 hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                  <FaApple className="text-4xl" />
                  <div className="text-left">
                    <p className="text-xs font-medium opacity-80">
                      Download on the
                    </p>
                    <p className="text-xl font-bold leading-tight">App Store</p>
                  </div>
                </button>
                {/* Google Play Button */}
                <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center justify-center gap-4 hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                  <FaGooglePlay className="text-3xl" />
                  <div className="text-left">
                    <p className="text-xs font-medium opacity-80">GET IT ON</p>
                    <p className="text-xl font-bold leading-tight">
                      Google Play
                    </p>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Phone Mockup Animation */}
          <motion.div
            className="w-full md:w-1/2 flex justify-center md:justify-end relative"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Decorative Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#5C3BFE]/10 to-[#FF9E0C]/10 rounded-full blur-3xl scale-75"></div>

            {/* Phone Image - Larger and more prominent */}
            <div className="relative w-full h-[400px] sm:h-[500px] md:h-[700px] lg:h-[800px] xl:h-[900px] max-w-[600px]">
              <Image
                src="/mock.png" // Replace with your image path
                alt="Mobile App Screenshot"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Download;
