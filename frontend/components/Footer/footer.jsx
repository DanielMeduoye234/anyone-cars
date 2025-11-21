"use client";

import React from "react";
import {
  FaCar,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-[1250px] mx-auto px-4 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="bg-gradient-to-br from-[#5C3BFE] to-[#FF9E0C] p-3 rounded-xl group-hover:scale-110 transition-transform">
                <FaCar className="text-2xl text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Anyone
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Experience premium car rental services with our extensive fleet.
              Your journey, our passion. Drive with confidence and style.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <FaMapMarkerAlt className="text-[#5C3BFE]" />
                <span>123 Main Street, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <FaPhoneAlt className="text-[#5C3BFE]" />
                <span>+996 247-1680</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <FaEnvelope className="text-[#5C3BFE]" />
                <span>info@carrental.com</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, href: "#" },
                { icon: FaTwitter, href: "#" },
                { icon: FaInstagram, href: "#" },
                { icon: FaLinkedinIn, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gradient-to-br hover:from-[#5C3BFE] hover:to-[#FF9E0C] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50"
                >
                  <social.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C]"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Fleet", href: "/cars" },
                { name: "How it Works", href: "/how-it-works" },
                { name: "Careers", href: "/careers" },
                { name: "Blog", href: "/blog" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[#5C3BFE] group-hover:w-4 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Working Hours
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C]"></span>
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { day: "Monday - Friday", time: "9:00 AM - 9:00 PM" },
                { day: "Saturday", time: "9:00 AM - 7:00 PM" },
                { day: "Sunday", time: "Closed" },
              ].map((schedule) => (
                <li
                  key={schedule.day}
                  className="flex justify-between items-center text-gray-400"
                >
                  <span className="font-medium">{schedule.day}</span>
                  <span className="text-white">{schedule.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Newsletter
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C]"></span>
            </h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Subscribe to get special offers, free giveaways, and exclusive
              deals.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-800/50 backdrop-blur-sm text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5C3BFE] text-sm border border-gray-700 hover:border-gray-600 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C] hover:from-[#4a2fd3] hover:to-[#e68e0b] text-white px-4 py-3 rounded-xl transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-purple-500/50 hover:scale-105"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 Car Rental. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="/privacy"
                className="text-gray-500 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-500 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-gray-500 hover:text-white transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
