"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaCar,
  FaDollarSign,
  FaCog,
  FaGasPump,
  FaSnowflake,
  FaArrowLeft,
} from "react-icons/fa";

interface Vendor {
  id: number;
  name: string;
}

const AddCarPage = () => {
  const router = useRouter();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    dailyRate: "",
    type: "Sedan",
    transmission: "Automat",
    fuel: "PB 95",
    hasAC: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const vendorData = localStorage.getItem("vendor");
    if (!vendorData) {
      router.push("/vendor/login");
      return;
    }
    setVendor(JSON.parse(vendorData));
  }, [router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const value =
      e.target.type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : e.target.value;

    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendor) return;

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:3000/api/vendors/${vendor.id}/cars`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            dailyRate: parseFloat(formData.dailyRate),
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        router.push("/vendor/dashboard");
      } else {
        setError(data.message || "Failed to add car");
      }
    } catch (err) {
      setError("Failed to add car. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5C3BFE]"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/vendor/dashboard"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-4 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-4xl font-bold text-black mb-2">Add New Vehicle</h1>
          <p className="text-gray-600">
            Fill in the details to list a new car on the platform
          </p>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Car Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                  placeholder="e.g., Camry 2023"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Brand
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                  placeholder="e.g., Toyota"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Daily Rate ($)
                </label>
                <div className="relative">
                  <FaDollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="number"
                    name="dailyRate"
                    value={formData.dailyRate}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                    placeholder="35.00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Vehicle Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                >
                  <option value="Sedan">Sedan</option>
                  <option value="Suv">SUV</option>
                  <option value="Cabriolet">Cabriolet</option>
                  <option value="Pickup">Pickup</option>
                  <option value="Minivan">Minivan</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Transmission
                </label>
                <select
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                >
                  <option value="Automat">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fuel Type
                </label>
                <select
                  name="fuel"
                  value={formData.fuel}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all"
                >
                  <option value="PB 95">Petrol (PB 95)</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="hasAC"
                  checked={formData.hasAC}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-gray-300 text-[#5C3BFE] focus:ring-[#5C3BFE]"
                />
                <span className="text-sm font-semibold text-gray-700">
                  Air Conditioning
                </span>
              </label>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C] text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {loading ? "Adding Vehicle..." : "Add Vehicle"}
              </button>
              <Link
                href="/vendor/dashboard"
                className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:border-gray-300 transition-all"
              >
                Cancel
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    </main>
  );
};

export default AddCarPage;
