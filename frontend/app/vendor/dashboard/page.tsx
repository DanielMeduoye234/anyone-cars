"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaCar,
  FaPlus,
  FaUser,
  FaSignOutAlt,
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

const VendorDashboardPage = () => {
  const router = useRouter();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if vendor is logged in
    const vendorData = localStorage.getItem("vendor");
    if (!vendorData) {
      router.push("/vendor/login");
      return;
    }

    const parsedVendor = JSON.parse(vendorData);
    setVendor(parsedVendor);

    // Fetch vendor's cars
    fetchVendorCars(parsedVendor.id);
  }, [router]);

  const fetchVendorCars = async (vendorId: number) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/vendors/${vendorId}/cars`
      );
      const data = await response.json();
      setCars(data);
    } catch (error) {
      console.error("Error fetching cars:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("vendor");
    router.push("/vendor/login");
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-black mb-2">
              Welcome back, {vendor.name}!
            </h1>
            <p className="text-gray-600">Manage your fleet and profile</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <FaCar className="text-2xl text-blue-600" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-black mb-1">{cars.length}</h3>
            <p className="text-gray-600">Total Vehicles</p>
          </motion.div>

          <Link
            href="/vendor/add-car"
            className="bg-gradient-to-br from-[#5C3BFE] to-[#4a2fd3] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-white group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <FaPlus className="text-2xl" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1">Add New Car</h3>
            <p className="text-white/80">List a new vehicle</p>
          </Link>

          <Link
            href="/vendor/profile"
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <FaUser className="text-2xl text-purple-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-black mb-1">Profile</h3>
            <p className="text-gray-600">View & edit</p>
          </Link>
        </div>

        {/* Cars List */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-black">Your Vehicles</h2>
            <Link
              href="/vendor/add-car"
              className="flex items-center gap-2 px-4 py-2 bg-[#5C3BFE] text-white rounded-xl hover:bg-[#4a2fd3] transition-colors"
            >
              <FaPlus />
              <span>Add Car</span>
            </Link>
          </div>

          {cars.length === 0 ? (
            <div className="text-center py-12">
              <FaCar className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-black mb-2">
                No vehicles yet
              </h3>
              <p className="text-gray-600 mb-6">
                Start by adding your first vehicle
              </p>
              <Link
                href="/vendor/add-car"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#5C3BFE] text-white rounded-xl hover:bg-[#4a2fd3] transition-colors"
              >
                <FaPlus />
                <span>Add Your First Car</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.map((car) => (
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
      </div>
    </main>
  );
};

export default VendorDashboardPage;
