"use client";

import React, { useState, useEffect } from "react";
import { FaCar, FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Vehicles", href: "/cars", bold: true },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Vendor Portal", href: "/vendor/login" },
  ];

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-[1250px] mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 text-black">
          <FaCar className="text-2xl sm:text-3xl" />
          <span className="text-xl sm:text-2xl font-bold tracking-tight">
            Anyone
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-gray-600 hover:text-black transition-colors text-sm lg:text-base ${
                link.bold ? "font-bold text-black" : "font-medium"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Section (Phone) */}
        <div className="hidden md:flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-full text-white">
            <FaPhoneAlt className="text-sm" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs text-gray-500 font-medium">
              Need help?
            </span>
            <span className="text-sm font-bold text-black">+996 247-1680</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-black focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Menu Overlay & Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-[300px] bg-white shadow-2xl z-50 md:hidden flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="p-5 flex justify-between items-center border-b border-gray-100">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-black"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FaCar className="text-2xl" />
                  <span className="text-xl font-bold tracking-tight">
                    Anyone
                  </span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-500 hover:text-black transition-colors p-1"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* Sidebar Links */}
              <nav className="flex flex-col p-5 space-y-6 overflow-y-auto">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-lg ${
                      link.bold
                        ? "font-bold text-black"
                        : "text-gray-600 font-medium"
                    } hover:text-blue-600 transition-colors`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}

                {/* Mobile Phone Section */}
                <div className="pt-6 border-t border-gray-100 mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-600 p-3 rounded-full text-white">
                      <FaPhoneAlt className="text-sm" />
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="text-xs text-gray-500 font-medium">
                        Need help?
                      </span>
                      <span className="text-sm font-bold text-black">
                        +996 247-1680
                      </span>
                    </div>
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
