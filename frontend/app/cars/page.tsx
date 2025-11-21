"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaCog,
  FaGasPump,
  FaSnowflake,
  FaCar,
} from "react-icons/fa";

interface Car {
  id: number;
  brand: string;
  type: string;
  dailyRate: number;
  transmission: string;
  fuel: string;
  hasAC: boolean;
  imageUrl?: string;
  name: string;
}

const CarsPage = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All vehicles");

  const vehicleTypes = [
    "All vehicles",
    "Sedan",
    "Cabriolet",
    "Pickup",
    "Suv",
    "Minivan",
  ];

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

  const filteredCars =
    activeFilter === "All vehicles"
      ? cars
      : cars.filter(
          (car) => car.type.toLowerCase() === activeFilter.toLowerCase()
        );

  if (loading) {
    return (
      <section className="w-full py-16 bg-white flex justify-center min-h-screen items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5C3BFE]"></div>
      </section>
    );
  }

  return (
    <main className="w-full py-16 md:py-24 bg-white min-h-screen">
      <div className="max-w-[1250px] mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-black font-sans mb-8">
            Select a vehicle group
          </h1>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {vehicleTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveFilter(type)}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
                  activeFilter === type
                    ? "bg-[#5C3BFE] text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-[#5C3BFE] hover:text-[#5C3BFE]"
                }`}
              >
                <FaCar className="text-sm" />
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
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

        {/* No Results */}
        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No vehicles found in this category.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default CarsPage;
