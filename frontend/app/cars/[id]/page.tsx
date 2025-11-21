"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  FaCog,
  FaGasPump,
  FaSnowflake,
  FaCar,
  FaCheckCircle,
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaStar,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import { motion } from "framer-motion";

interface Car {
  id: number;
  brand: string;
  type: string;
  dailyRate: number;
  transmission: string;
  fuel: string;
  hasAC: boolean;
  name: string;
  imageUrl?: string;
}

const CarDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDays, setSelectedDays] = useState(3);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/cars/${params.id}`);
        const data = await response.json();
        setCar(data);
      } catch (error) {
        console.error("Error fetching car:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchCar();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#5C3BFE]"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-black mb-4">Car Not Found</h1>
          <button
            onClick={() => router.push("/cars")}
            className="text-[#5C3BFE] hover:underline"
          >
            Back to Cars
          </button>
        </div>
      </div>
    );
  }

  const features = [
    { icon: FaCheckCircle, text: "Free Cancellation up to 24 hours" },
    { icon: FaCheckCircle, text: "Unlimited Mileage" },
    { icon: FaCheckCircle, text: "Full Insurance Coverage" },
    { icon: FaCheckCircle, text: "24/7 Roadside Assistance" },
    { icon: FaCheckCircle, text: "GPS Navigation System" },
    { icon: FaCheckCircle, text: "Bluetooth Connectivity" },
  ];

  const specs = [
    { label: "Transmission", value: car.transmission, icon: FaCog },
    { label: "Fuel Type", value: car.fuel, icon: FaGasPump },
    { label: "Air Conditioning", value: car.hasAC ? "Yes" : "No", icon: FaSnowflake },
    { label: "Seats", value: "5 Passengers", icon: FaUsers },
  ];

  return (
    <main className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20 md:py-32 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#5C3BFE] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF9E0C] rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-[1296px] mx-auto px-4">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.push("/cars")}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Vehicles</span>
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Car Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <span className="text-sm font-semibold">{car.type}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                {car.brand}
              </h1>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Experience luxury and performance with this premium {car.type.toLowerCase()}.
                Perfect for your next adventure.
              </p>
              
              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-6xl font-bold bg-gradient-to-r from-[#FF9E0C] to-yellow-300 bg-clip-text text-transparent">
                  ${car.dailyRate}
                </span>
                <span className="text-2xl text-white/60">/ day</span>
              </div>

              {/* Quick Specs */}
              <div className="flex flex-wrap gap-4">
                {specs.slice(0, 3).map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl"
                  >
                    <spec.icon className="text-[#FF9E0C]" />
                    <span className="text-sm font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Car Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] md:h-[500px] w-full"
            >
              <div className="w-full h-full bg-white/5 backdrop-blur-sm rounded-3xl flex items-center justify-center overflow-hidden">
                {car.imageUrl ? (
                  <img
                    src={car.imageUrl}
                    alt={`${car.brand} ${car.type}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaCar className="text-9xl text-white/20" />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-[1296px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-12">
              {/* Specifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-black mb-6">
                  Specifications
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
                    >
                      <div className="w-14 h-14 bg-gradient-to-br from-[#5C3BFE] to-[#FF9E0C] rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <spec.icon className="text-2xl text-white" />
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{spec.label}</p>
                      <p className="text-lg font-bold text-black">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-black mb-6">
                  What's Included
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-gray-50 rounded-xl p-4"
                    >
                      <FaCheckCircle className="text-green-500 text-xl flex-shrink-0" />
                      <span className="text-gray-800 font-medium">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Why Choose Us */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#5C3BFE] to-[#4a2fd3] rounded-3xl p-8 md:p-12 text-white"
              >
                <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { icon: FaStar, title: "Top Rated", text: "4.9/5 Rating" },
                    { icon: FaShieldAlt, title: "Fully Insured", text: "Complete Coverage" },
                    { icon: FaCheckCircle, title: "Best Price", text: "Guaranteed" },
                  ].map((item) => (
                    <div key={item.title} className="text-center">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <item.icon className="text-3xl text-[#FF9E0C]" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-white/80">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <h3 className="text-2xl font-bold text-black mb-6">
                  Book This Car
                </h3>

                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pickup Location
                    </label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter location"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pickup Date
                    </label>
                    <div className="relative">
                      <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Return Date
                    </label>
                    <div className="relative">
                      <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Rental Duration
                    </label>
                    <select
                      value={selectedDays}
                      onChange={(e) => setSelectedDays(Number(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                    >
                      {[1, 2, 3, 5, 7, 14, 30].map((days) => (
                        <option key={days} value={days}>
                          {days} {days === 1 ? "Day" : "Days"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Daily Rate</span>
                      <span className="font-semibold text-black">${car.dailyRate}</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600">Duration</span>
                      <span className="font-semibold text-black">{selectedDays} days</span>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold">
                      <span>Total</span>
                      <span className="text-[#5C3BFE]">
                        ${car.dailyRate * selectedDays}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C] text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
                  >
                    Book Now
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Free cancellation up to 24 hours before pickup
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CarDetailPage;
