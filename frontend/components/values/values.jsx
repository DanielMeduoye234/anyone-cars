"use client";

import React from "react";
import { FaMapMarkerAlt, FaCar, FaWallet } from "react-icons/fa";

const Values = () => {
  const valuesData = [
    {
      id: 1,
      title: "Convenient Locations",
      description:
        "Find us easily at major airports and city centers near you for quick pickup.",
      icon: <FaMapMarkerAlt className="w-8 h-8 text-blue-600" />,
    },
    {
      id: 2,
      title: "Wide Range of Cars",
      description:
        "Choose from our extensive fleet of luxury, sports, and family vehicles.",
      icon: <FaCar className="w-8 h-8 text-blue-600" />,
    },
    {
      id: 3,
      title: "Best Price Guarantee",
      description:
        "We offer competitive rates and special deals to suit every budget.",
      icon: <FaWallet className="w-8 h-8 text-blue-600" />,
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 bg-white">
      <div className="max-w-[1250px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {valuesData.map((value) => (
            <div
              key={value.id}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-6 relative w-16 h-16 flex items-center justify-center bg-blue-50 rounded-full">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-black mb-4 font-sans">
                {value.title}
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed max-w-[300px]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
