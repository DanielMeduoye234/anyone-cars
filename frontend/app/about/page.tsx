"use client";

import React from "react";
import {
  FaRocket,
  FaEye,
  FaHeart,
  FaUsers,
  FaStar,
  FaShieldAlt,
  FaCar,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import BrandSlider from "../../components/brandSlider/brandSlider";

const AboutPage = () => {
  const values = [
    {
      icon: FaHeart,
      title: "Customer First",
      description:
        "Your satisfaction is our priority. We go above and beyond to ensure every journey is exceptional.",
    },
    {
      icon: FaStar,
      title: "Excellence",
      description:
        "We maintain the highest standards in our fleet, service, and customer experience.",
    },
    {
      icon: FaShieldAlt,
      title: "Trust & Safety",
      description:
        "Your safety is paramount. All our vehicles are regularly maintained and fully insured.",
    },
    {
      icon: FaUsers,
      title: "Community",
      description:
        "We're more than a service - we're a community of driving enthusiasts and travelers.",
    },
  ];

  const stats = [
    { icon: FaCar, number: "500+", label: "Premium Vehicles" },
    { icon: FaUsers, number: "50K+", label: "Happy Customers" },
    { icon: FaMapMarkerAlt, number: "25+", label: "Locations" },
    { icon: FaStar, number: "4.9", label: "Average Rating" },
  ];

  return (
    <main className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#5C3BFE] via-[#4a2fd3] to-[#3a1fb3] text-white py-20 md:py-32 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-[1296px] mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Driving Your Dreams
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">
                Since 2015
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              We're passionate about connecting people with premium vehicles for
              unforgettable journeys. Your adventure starts here.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-[1296px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2015, Car Rental began with a simple vision: to make
                  premium car rental accessible, affordable, and enjoyable for
                  everyone. What started as a small fleet of 10 vehicles has grown
                  into a trusted network of over 500 premium cars across 25
                  locations.
                </p>
                <p>
                  We've built our reputation on reliability, transparency, and
                  exceptional customer service. Every member of our team shares a
                  passion for automobiles and a commitment to making your rental
                  experience seamless.
                </p>
                <p>
                  Today, we're proud to serve over 50,000 satisfied customers
                  annually, helping them create memories on the road, one journey
                  at a time.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop"
                alt="Our Story"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-[1296px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#5C3BFE] to-[#FF9E0C] rounded-2xl flex items-center justify-center mb-6">
                <FaRocket className="text-3xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-black mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To provide exceptional car rental experiences that empower people
                to explore, travel, and create unforgettable memories with
                confidence and ease.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#5C3BFE] to-[#FF9E0C] rounded-2xl flex items-center justify-center mb-6">
                <FaEye className="text-3xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-black mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To become the world's most trusted and innovative car rental
                platform, setting new standards for quality, sustainability, and
                customer satisfaction.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Slider */}
      <BrandSlider />

      {/* Values Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-[1296px] mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-all hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#5C3BFE] to-[#FF9E0C] rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-[#5C3BFE] to-[#4a2fd3] text-white">
        <div className="max-w-[1296px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="text-5xl mx-auto mb-4 text-orange-400" />
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
