"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to handle scroll detection for the shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    // This header is sticky and gets a shadow on scroll.
    // The gradient background is now applied here.
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 
      bg-white ${
        isScrolled ? "shadow-lg" : "shadow-none"
      }`}
    >
      {/* This nav is the main content container */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6 lg:px-10">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group" onClick={closeMenu}>
          <div className="relative">
            <Image
              src="/assests/logo.jpeg" 
              alt="Dr Bharad's Smileywood"
              width={60}
              height={60}
              className="rounded-full ring-2 ring-red-100 group-hover:ring-[#e04b3d] group-hover:scale-105 transition-all duration-300 shadow-md w-12 h-12 md:w-16 md:h-16"
            />
          </div>
          <div className="flex flex-col justify-center text-left group -space-y-1">
  <p className="text-sm lg:text-sm font-semibold text-gray-600 tracking-wide uppercase transition-colors duration-300 leading-tight">
    Dr. Bharad&apos;s
  </p>
  <p className="text-lg lg:text-xl font-extrabold bg-gradient-to-r from-[#e04b3d] via-[#d64538] to-[#c33d30] bg-clip-text text-transparent tracking-relaxed leading-tight">
    SMILEYWOOD
  </p>
  </div>
        </Link>

        {/* Right side container (Desktop Links + CTA + Mobile Button) */}
      {/* <div className="flex items-center gap-60"> */}
        {/* Center Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-black">
          {[
            { href: "/", label: "HOME" },
            { href: "/about", label: "ABOUT US" },
            { href: "/services", label: "OUR SERVICES" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative group py-2 hover:text-[#e04b3d] transition-colors duration-300"
            >
              <span className="relative z-10">{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#e04b3d] group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
          ))}
        </div>

          {/* Gradient CTA Button (Desktop) */}
          <Link
            href="/appointment"
            className="relative group bg-[#e04b3d] text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:shadow-2xl hover:shadow-red-500/30 transition-all duration-300 hidden md:inline-flex overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <span className="relative z-10 flex items-center gap-2">
              Book Appointment
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </Link>

          {/* Mobile Menu Button (Hamburger Icon) */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-black focus:outline-none">
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        {/* </div> */}
      </nav>

      {/* --- Mobile Menu (Dropdown) --- */}
      {/* This slides down from the header */}
      <div 
        className={`md:hidden absolute left-0 w-full bg-white overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100 shadow-lg" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 space-y-3">
          <Link
            href="/"
            className="block text-black font-semibold py-2.5 px-4 rounded-lg hover:bg-white/10 transition-colors"
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block text-black font-semibold py-2.5 px-4 rounded-lg hover:bg-white/10 transition-colors"
            onClick={closeMenu}
          >
            About Us
          </Link>
          <Link
            href="/services"
            className="block text-black font-semibold py-2.5 px-4 rounded-lg hover:bg-white/10 transition-colors"
            onClick={closeMenu}
          >
            Our Services
          </Link>
          <Link
            href="/appointment"
            className="block bg-[#e04b3d] text-white text-center font-bold py-3 px-4 rounded-full shadow-md hover:bg-gray-200 transition-all duration-300 mt-4"
            onClick={closeMenu}
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;