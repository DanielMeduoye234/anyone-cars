"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaCar,
  FaArrowLeft,
  FaCog,
  FaGasPump,
  FaSnowflake,
} from "react-icons/fa";

interface Vendor {
  id: number;
  name: string;
  email: string;
  phone?: string;
  description?: string;
  cars: Car[];
}

interface Car {
  id: number;
  brand: string;
  type: string;
  dailyRate: number;
  transmission: string;
  fuel: string;
  hasAC: boolean;
}

const VendorProfilePage = () => {
  const router = useRouter();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const vendorData = localStorage.getItem("vendor");
    if (!vendorData) {
      router.push("/vendor/login");
      return;
    }

    const parsedVendor = JSON.parse(vendorData);
    fetchVendorProfile(parsedVendor.id);
  }, [router]);

  const fetchVendorProfile = async (vendorId: number) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/vendors/${vendorId}`
      );
      const data = await response.json();
      setVendor(data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5C3BFE]"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-[1296px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/vendor/dashboard"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-4 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-4xl font-bold text-black mb-2">Vendor Profile</h1>
          <p className="text-gray-600">Your business information and listings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-gradient-to-br from-[#5C3BFE] to-[#FF9E0C] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl font-bold text-white">
                  {vendor.name.charAt(0).toUpperCase()}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-black text-center mb-6">
                {vendor.name}
              </h2>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <FaEnvelope className="text-[#5C3BFE]" />
                  <span className="text-sm">{vendor.email}</span>
                </div>

                {vendor.phone && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <FaPhone className="text-[#5C3BFE]" />
                    <span className="text-sm">{vendor.phone}</span>
                  </div>
                )}

                <div className="flex items-center gap-3 text-gray-600">
                  <FaCar className="text-[#5C3BFE]" />
                  <span className="text-sm">
                    {vendor.cars.length} Vehicle{vendor.cars.length !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {vendor.description && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">
                    About
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {vendor.description}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Cars List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-black">Your Vehicles</h2>
                <Link
                  href="/vendor/add-car"
                  className="px-4 py-2 bg-[#5C3BFE] text-white rounded-xl hover:bg-[#4a2fd3] transition-colors text-sm font-semibold"
                >
                  Add Vehicle
                </Link>
              </div>

              {vendor.cars.length === 0 ? (
                <div className="text-center py-12">
                  <FaCar className="text-6xl text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-black mb-2">
                    No vehicles listed yet
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start by adding your first vehicle
                  </p>
                  <Link
                    href="/vendor/add-car"
                    className="inline-block px-6 py-3 bg-[#5C3BFE] text-white rounded-xl hover:bg-[#4a2fd3] transition-colors"
                  >
                    Add Your First Car
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {vendor.cars.map((car) => (
                    <div
                      key={car.id}
                      className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="w-full h-32 bg-gray-200 rounded-xl flex items-center justify-center mb-4">
                        <FaCar className="text-4xl text-gray-300" />
                      </div>
                      <h3 className="text-xl font-bold text-black mb-1">
                        {car.brand}
                      </h3>
                      <p className="text-gray-500 text-sm mb-3">{car.type}</p>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-bold text-[#5C3BFE]">
                          ${car.dailyRate}
                        </span>
                        <span className="text-xs text-gray-500">per day</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <FaCog />
                          <span>{car.transmission}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaGasPump />
                          <span>{car.fuel}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaSnowflake />
                          <span>{car.hasAC ? "AC" : "No AC"}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default VendorProfilePage;
