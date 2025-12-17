"use client";
import React from 'react';
import { useState, useEffect } from 'react';
import Navbar from './components/navbar';  
import AboutUsSection from './components/about';
import Services from './components/services';
import Image from 'next/image';
import Link from 'next/link';
import Testimonials from './components/testimonials';
import Footer from './components/footer';
import ScreenLoader from './components/screenloader';
import FadeIn from './components/fadein';
import GradientText from './components/gradient';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(false), 1800);
    const removeTimer = setTimeout(() => setLoading(false), 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (loading) {
    return (
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          fadeOut ? "opacity-0" : "opacity-100"
        }`}
      >
        <ScreenLoader />
      </div>
    );
  }

  return (
    <div className="relative bg-gradient-to-r from-[#E93E3A] via-[#ED683C] to-[#F8C24A] min-h-screen">
      <Navbar/>
      {/* Hero Section with Gradient Background */}
      <main className="bg-gradient-to-r from-[#E93E3A] via-[#ED683C] to-[#F8C24A] min-h-screen flex flex-col items-center justify-center p-6 pb-0 relative">
      <FadeIn>
      <div className="relative">
            <Image
              src="/assests/logo.jpeg"
              alt="Dr Bharad's Smileywood"
              width={150}
              height={160}
              className="rounded-full ring-2 ring-red-100 shadow-md group-hover:ring-[#e04b3d] group-hover:scale-105 transition-all duration-300 shadow-md transform w-28 h-auto -translate-y-5 md:w-36 md:-translate-y-5"
            />
          </div>
          </FadeIn>
          <div className="flex flex-col items-center text-center transform -translate-y-10 mb-10 py-10">
              <FadeIn>
              <GradientText
                colors ={["#f5f5f5", "#f8f5fa", "#d6dde2", "#f8f5fa", "#f5f5f5"]}
                animationSpeed={5}
                showBorder={false}
                className="custom-class">
                <div className="flex flex-row md:flex-row items-baseline gap-1 md:items-baseline md:gap-2">
                  <span className="text-lg md:text-2xl font-semibold tracking-relaxed transition-colors duration-300 leading-tight">
                    Dr. BHARAD&apos;S
                  </span>
                  <p className='text-lg md:text-2xl font-extrabold tracking-relaxed leading-tight'>
                    SMILEYWOOD
                  </p>
                </div>
              </GradientText>
              </FadeIn>
              <FadeIn>
                <h1 className="text-4xl mt-1 font-bold sm:text-4xl md:text-[42px] leading-[1.12] sm:leading-[1.1] md:leading-[1.08] md:font-semibold tracking-[-0.02em] mb-6 max-w-4xl mx-auto text-white">
                    Personalized Care for Your Smile
                </h1>
              </FadeIn>
              <FadeIn>
                <p className="text-white text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                  Experience expert dental care with modern technology precision, and a gentle 
                  <br className="hidden sm:block" />
                  touch focused on your smile.
                </p>
              </FadeIn>
              {/*buttons*/}
              <FadeIn>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link href="/appointment" 
                  className="bg-white text-[#f06e40] font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-colors duration-300">
                    Book an appointment
                  </Link>
                  <Link
                  href="/services" 
                  className="border-2 border-white text-white font-semibold py-3 px-8 rounded-full hover:bg-white hover:text-[#f06e40] transition-colors duration-300">
                    View our services
                  </Link>
                </div>
              </FadeIn>
          </div>

           {/* White Card that pops out from hero section - FIX #1: Full width on mobile */}
      <section className="py-16 pb-0 mb-0 -mt-32 relative z-10 w-full">
  <div className="container mx-auto px-0 sm:px-4 max-w-6xl">
    <div className="bg-gradient-to-br from-white/95 via-orange-50/90 to-amber-50/95 backdrop-blur-sm rounded-none sm:rounded-3xl sm:rounded-b-none shadow-2xl shadow-b-none p-6 sm:p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center border-0 sm:border sm:border-orange-100/50 mb-0">
      
      {/* Left Column: Statistics - FIX #2: Flex row on mobile */}
      <div className="flex flex-row md:flex-col justify-around md:justify-around md:h-full space-x-4 md:space-x-0 md:space-y-8">
        <FadeIn>
          <div className="flex flex-col space-y-1 group flex-1">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f06e40] to-orange-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
              <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">4K+</p>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700 leading-tight">Patients Treated</p>
            <p className="text-xs text-gray-600 mt-1 hidden sm:block">Committed to restoring smiles and improving lives every day.</p>
          </div>
        </FadeIn>
        
        <FadeIn>
          <div className="flex flex-col space-y-1 group flex-1">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f06e40] to-orange-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
              <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">12+</p>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700 leading-tight">Dental Care Plans</p>
            <p className="text-xs text-gray-600 mt-1 hidden sm:block">We have care plans for every need you have.</p>
          </div>
        </FadeIn>
      </div>

      {/* Middle Column: The main dentist image */}
      <FadeIn>
        <div className="md:col-span-1 flex justify-center order-first md:order-none">
          <div className="relative group 
            w-[90vw] h-[120vw] max-w-sm  // Mobile: 90% viewport width, 120% viewport width height
            sm:w-[70vw] sm:h-[100vw] sm:max-w-md // Tablet: Slightly smaller relative to viewport, capped
            md:w-full md:h-[500px] md:max-w-md // Desktop: Fill parent column, fixed height, max-width to not get too huge
            lg:h-[500px] lg:max-w-lg // Larger Desktop: Even taller, larger max-width
            xl:h-[400px] xl:max-w-xl // Extra Large Desktop
            rounded-2xl overflow-hidden shadow-xl transition-all duration-300 transform hover:scale-105"
          >
    {/* Decorative background for the image container - consider removing if not needed */}
    {/* <div className="absolute inset-0 bg-transparent rounded-lg transition-all"></div> */}

            <Image
              src="/assests/ptnt02.png" // Corrected typo: /assests -> /assets
              alt="Doctor treating patient"
              fill // Use fill to make the image cover its parent div
              className="object-cover transition-transform duration-300 group-hover:scale-110" // object-cover ensures it fills, group-hover adds a nice effect
              priority
            />
          </div>
        </div>
      </FadeIn>

      {/* Right Column: More statistics - FIX #2: Flex row on mobile */}
      <div className="flex flex-row md:flex-col justify-around md:justify-around md:h-full space-x-4 md:space-x-0 md:space-y-8 md:text-right">
        <FadeIn>
          <div className="flex flex-col space-y-1 md:items-end group flex-1">
            <div className="flex items-center md:flex-row-reverse">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f06e40] to-orange-500 rounded-full mr-2 md:mr-0 md:ml-2 group-hover:scale-125 transition-transform"></span>
              <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">6+</p>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700 leading-tight">Years of Experience</p>
            <p className="text-xs text-gray-600 mt-1 hidden sm:block">Restoring smiles and providing dental care for over a decade.</p>
          </div>
        </FadeIn>
        
        <FadeIn>
          <div className="flex flex-col space-y-1 md:items-end group flex-1">
            <div className="flex items-center md:flex-row-reverse">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f06e40] to-orange-500 rounded-full mr-2 md:mr-0 md:ml-2 group-hover:scale-125 transition-transform"></span>
              <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">100%</p>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700 leading-tight">Patient Satisfaction</p>
            <p className="text-xs text-gray-600 mt-1 hidden sm:block">Trusted by the community for guaranteed and satisfactory results.</p>
          </div>
        </FadeIn>
      </div>
    </div>
  </div>
</section>
          
      </main>
      
     
      <div className='bg-gray-50'>
        <AboutUsSection />
      <Services />
      {/* FIX #3: Better margin for Make an Appointment on mobile */}
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 mb-12 sm:mb-16">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-yellow-400 p-6 sm:p-8 md:p-12 text-white">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 sm:gap-8 relative z-10">
                {/* Left Column - Text Content */}
                <div className="space-y-4 sm:space-y-6">
                  <FadeIn>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                      Make an Appointment
                    </h2>
                  </FadeIn>
                  <FadeIn>
                    <p className="text-sm sm:text-base opacity-90">
                      The latest equipment, high-precision digital technologies and the best achievements of modern world medicine have allowed us to create a completely new, unprecedented level of painlessness, safety and comfort for patients.
                    </p>
                  </FadeIn>
                  <FadeIn>
                    <Link href="/appointment">
                      <button className="bg-white text-orange-600 font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-gray-100 transition-colors duration-300">
                        Book An Appointment
                      </button>
                    </Link>
                  </FadeIn>
                </div>
    
                {/* Right Column - Abstract Images */}
                <div className="relative h-64 md:h-80 hidden md:block">
                  {/* Image 1 - Dental Chair */}
                  <div className="absolute top-0 right-10 w-40 h-40 rounded-full overflow-hidden shadow-lg">
                    <Image
                      src="/assests/dntl-photo.png"
                      alt="Dental Clinic Chair"
                      width={200}
                      height={200}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  {/* Image 2 - Doctor */}
                  <div className="absolute bottom-0 right-0 w-56 h-56 rounded-tl-full overflow-hidden shadow-lg">
                     <Image
                      src="/assests/stock3.jpg"
                      alt="Doctor with equipment"
                      width={300}
                      height={300}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  {/* White Circle */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full opacity-90 shadow-xl"></div>
                </div>
              </div>
            </div>
    </div>
    <Testimonials />
    <div className='bg-white'>
      <Footer />
    </div>
    
      </div>

      
    </div>
    
    
  )
}