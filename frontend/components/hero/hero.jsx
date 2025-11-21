"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaChevronDown } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";

const VideoHero = dynamic(() => import("./VideoHero"), { ssr: false });

const Hero = () => {
  const [carType, setCarType] = useState("");
  const [rentalPlace, setRentalPlace] = useState("");
  const [returnPlace, setReturnPlace] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);

  const dropdownRef = useRef(null);

  const carTypes = ["SUV", "Sedan", "Hatchback", "Coupe", "Convertible"];
  const locations = ["New York", "Los Angeles", "Chicago", "Houston", "Miami"];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleSelect = (setter, value) => {
    setter(value);
    setOpenDropdown(null);
  };

  return (
    <section className="bg-black w-full py-12 md:py-16 relative overflow-hidden min-h-[800px]">
      {/* Background Decoration (Video Hero) */}
      <div className="absolute inset-0 w-full h-full z-0">
        <VideoHero />
      </div>

      <div className="max-w-[1250px] mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        {/* Left Section - Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-1 text-white max-w-[686px]"
        >
          <h1 className="text-4xl md:text-5xl lg:text-[64px] font-bold leading-tight mb-6 font-sans">
            Experience the road like never before
          </h1>
          <p className="text-base md:text-lg mb-8 font-sans opacity-90 max-w-[500px]">
            Unlock your journey with our premium fleet. From city streets to
            scenic routes, we provide the perfect ride for every adventure. Book
            now and drive with confidence.
          </p>
          <Link href="/cars">
            <button className="bg-[#FF9E0C] hover:bg-[#e68e0b] text-white font-medium rounded transition-colors w-[154px] h-[40px] flex items-center justify-center">
              View all cars
            </button>
          </Link>
        </motion.div>

        {/* Right Section - Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="bg-white rounded-xl p-8 shadow-lg w-full max-w-[416px] h-auto min-h-[503px] flex flex-col justify-center"
        >
          <h2 className="text-2xl font-bold text-black mb-8 text-center">
            Book your car
          </h2>
          <form className="space-y-4" ref={dropdownRef}>
            {/* Car Type */}
            <div className="relative">
              <div
                className="flex items-center justify-between bg-gray-50 p-3 rounded border border-gray-100 cursor-pointer hover:border-gray-300 transition-colors"
                onClick={() => toggleDropdown("carType")}
              >
                <span
                  className={`text-sm ${
                    carType ? "text-black" : "text-gray-500"
                  }`}
                >
                  {carType || "Car type"}
                </span>
                <FaChevronDown className="text-gray-400 text-xs" />
              </div>
              {openDropdown === "carType" && (
                <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded mt-1 shadow-lg z-20 max-h-48 overflow-y-auto">
                  {carTypes.map((type) => (
                    <div
                      key={type}
                      className="p-3 hover:bg-gray-50 cursor-pointer text-sm text-gray-700"
                      onClick={() => handleSelect(setCarType, type)}
                    >
                      {type}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Place of Rental */}
            <div className="relative">
              <div
                className="flex items-center justify-between bg-gray-50 p-3 rounded border border-gray-100 cursor-pointer hover:border-gray-300 transition-colors"
                onClick={() => toggleDropdown("rentalPlace")}
              >
                <span
                  className={`text-sm ${
                    rentalPlace ? "text-black" : "text-gray-500"
                  }`}
                >
                  {rentalPlace || "Place of rental"}
                </span>
                <FaChevronDown className="text-gray-400 text-xs" />
              </div>
              {openDropdown === "rentalPlace" && (
                <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded mt-1 shadow-lg z-20 max-h-48 overflow-y-auto">
                  {locations.map((loc) => (
                    <div
                      key={loc}
                      className="p-3 hover:bg-gray-50 cursor-pointer text-sm text-gray-700"
                      onClick={() => handleSelect(setRentalPlace, loc)}
                    >
                      {loc}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Place of Return */}
            <div className="relative">
              <div
                className="flex items-center justify-between bg-gray-50 p-3 rounded border border-gray-100 cursor-pointer hover:border-gray-300 transition-colors"
                onClick={() => toggleDropdown("returnPlace")}
              >
                <span
                  className={`text-sm ${
                    returnPlace ? "text-black" : "text-gray-500"
                  }`}
                >
                  {returnPlace || "Place of return"}
                </span>
                <FaChevronDown className="text-gray-400 text-xs" />
              </div>
              {openDropdown === "returnPlace" && (
                <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded mt-1 shadow-lg z-20 max-h-48 overflow-y-auto">
                  {locations.map((loc) => (
                    <div
                      key={loc}
                      className="p-3 hover:bg-gray-50 cursor-pointer text-sm text-gray-700"
                      onClick={() => handleSelect(setReturnPlace, loc)}
                    >
                      {loc}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Rental Date */}
            <div className="relative">
              <div className="flex items-center justify-between bg-gray-50 p-3 rounded border border-gray-100 cursor-pointer hover:border-gray-300 transition-colors">
                <span className="text-gray-500 text-sm">Rental date</span>
                <FaCalendarAlt className="text-gray-400 text-sm" />
              </div>
            </div>

            {/* Return Date */}
            <div className="relative">
              <div className="flex items-center justify-between bg-gray-50 p-3 rounded border border-gray-100 cursor-pointer hover:border-gray-300 transition-colors">
                <span className="text-gray-500 text-sm">Return date</span>
                <FaCalendarAlt className="text-gray-400 text-sm" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#FF9E0C] hover:bg-[#e68e0b] text-white font-bold rounded transition-colors w-full h-[40px] mt-6"
            >
              Book now
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
