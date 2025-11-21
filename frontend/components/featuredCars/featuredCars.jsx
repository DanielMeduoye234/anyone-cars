"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaCog,
  FaGasPump,
  FaSnowflake,
  FaArrowRight,
  FaCar,
} from "react-icons/fa";

const FeaturedCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/cars");
        const data = await response.json();
        setCars(data);
      } catch (error) {
        console.error("Error fetching cars:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  if (loading) {
    return (
      <section className="w-full py-16 bg-gray-50 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </section>
    );
  }

  return (
    <section className="w-full py-12 md:py-16 bg-gray-50">
      <div className="max-w-[1250px] mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black font-sans max-w-md">
            Choose the car that suits you
          </h2>
          <Link
            href="/cars"
            className="hidden md:flex items-center text-black font-semibold hover:text-[#5C3BFE] transition-colors"
          >
            View All <FaArrowRight className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-gray-50 rounded-3xl p-6 hover:shadow-lg transition-shadow flex flex-col"
            >
              {/* Car Image */}
              <div className="relative w-full h-48 mb-6 overflow-hidden rounded-2xl bg-gray-200">
                {car.imageUrl ? (
                  <img
                    src={car.imageUrl}
                    alt={`${car.brand} ${car.type}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FaCar className="text-6xl text-gray-300 opacity-40" />
                  </div>
                )}
              </div>

              {/* Car Info */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-black mb-1">
                    {car.brand}
                  </h3>
                  <p className="text-gray-500 text-sm">{car.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#5C3BFE] font-bold text-xl">
                    ${car.dailyRate}
                  </p>
                  <p className="text-gray-400 text-xs">per day</p>
                </div>
              </div>

              {/* Specs */}
              <div className="flex justify-between items-center mb-6 text-gray-600 text-sm">
                <div className="flex items-center gap-1">
                  <FaCog className="text-gray-800" />
                  <span>{car.transmission}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaGasPump className="text-gray-800" />
                  <span>P8 95</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaSnowflake className="text-gray-800" />
                  <span>{car.hasAC ? "AC" : "No AC"}</span>
                </div>
              </div>

              {/* Button */}
              <Link
                href={`/cars/${car.id}`}
                className="w-full py-3 bg-[#5C3BFE] text-white rounded-xl font-semibold hover:bg-[#4a2fd3] transition-colors mt-auto text-center block"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <Link
            href="/cars"
            className="flex items-center text-black font-semibold hover:text-[#5C3BFE] transition-colors"
          >
            View All <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
