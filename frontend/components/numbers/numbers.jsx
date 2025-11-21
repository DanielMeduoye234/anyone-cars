"use client";

import React, { useEffect, useRef } from "react";
import {
  FaCar,
  FaUserFriends,
  FaCalendarCheck,
  FaTachometerAlt,
} from "react-icons/fa";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

const Counter = ({ value, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
    duration: 2000,
  });

  // Parse numeric part and suffix
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, motionValue, numericValue]);

  const [displayValue, setDisplayValue] = React.useState(0);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.floor(latest));
    });
    return () => unsubscribe();
  }, [springValue]);

  return (
    <div ref={ref} className="text-left">
      <h3 className="text-3xl font-bold text-gray-900 flex items-baseline">
        {displayValue}
        {suffix}
      </h3>
      <p className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
        {label}
      </p>
    </div>
  );
};

const Numbers = () => {
  const stats = [
    {
      id: 1,
      number: "540+",
      label: "Cars",
      icon: <FaCar className="text-white text-2xl" />,
    },
    {
      id: 2,
      number: "20k+",
      label: "Customers",
      icon: <FaUserFriends className="text-white text-2xl" />,
    },
    {
      id: 3,
      number: "25+",
      label: "Years",
      icon: <FaCalendarCheck className="text-white text-2xl" />,
    },
    {
      id: 4,
      number: "20m+",
      label: "Miles",
      icon: <FaTachometerAlt className="text-white text-2xl" />,
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 bg-gray-50 flex justify-center px-4">
      <div className="w-full max-w-[1296px] bg-gradient-to-r from-[#5C3BFE] to-[#4a2fd3] rounded-[20px] py-16 px-6 md:px-12 lg:px-20 text-center relative overflow-hidden shadow-2xl">
        {/* Background Pattern/Image Placeholder */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <FaCar className="absolute -left-10 -bottom-10 text-[300px] text-white transform -rotate-12" />
        </div>

        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-sans tracking-tight">
            Facts In Numbers
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-16 font-sans leading-relaxed text-lg">
            Experience the best car rental service with our extensive fleet and
            dedicated support.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-xl hover:transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-400 flex items-center justify-center flex-shrink-0 shadow-md text-white">
                  {stat.icon}
                </div>
                <Counter value={stat.number} label={stat.label} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Numbers;
