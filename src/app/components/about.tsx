import React from "react";
import { ArrowRight, Heart, Shield, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
const AboutSection = () => {
  // Replace these paths with your actual image paths
  // const imagePath = "/assests/stock2.jpg";
  
  return (
    <section
      id="about"
      className="relative bg-gradient-to-br from-white via-red-50/30 to-white text-black pt-24 px-6 md:px-16 overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/20 rounded-full blur-3xl -z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-100/20 rounded-full blur-3xl -z-0"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
        {/* Left: Enhanced Image Composition */}
        <div className="relative w-full md:w-1/2 flex justify-center items-center min-h-[400px]">
          {/* Decorative circle backdrop */}
          <div className="absolute w-80 h-80 bg-gradient-to-br from-red-100 to-red-50 rounded-full opacity-40 animate-pulse"></div>
          
          {/* Background tilted images with better positioning */}
          <div className="absolute -left-8 top-8 rotate-[-8deg] opacity-60 transition-all duration-500 hover:opacity-80 hover:scale-105">
            <div className="w-64 h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl shadow-2xl overflow-hidden">
              <Image
                  src="/assests/patient2.jpg"
                  alt="Doctor treating patient"
                  fill
                  className="relative w-full h-auto max-w-xs md:max-w-full object-cover rounded-lg transition-all"
                  priority 
              />
            </div>
          </div>

          <div className="absolute -right-4 bottom-8 rotate-[8deg] opacity-60 transition-all duration-500 hover:opacity-80 hover:scale-105">
            <div className="w-64 h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl shadow-2xl overflow-hidden">
              <Image
                  src="/assests/patient3.jpg"
                  alt="Doctor treating patient"
                  fill
                  className="relative w-full h-auto max-w-xs md:max-w-full object-cover rounded-lg transition-all"
                  priority 
              />
            </div>
          </div>

          {/* Main front image with enhanced styling */}
          <div className="relative z-10 transform transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e04b3d] to-[#c33d30] rounded-3xl blur-xl opacity-30"></div>
            <div className="relative w-80 h-80 bg-gradient-to-br from-gray-300 to-gray-400 rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
              <Image
                  src="/assests/child2.jpg"
                  alt="Doctor treating patient"
                  fill
                  className="relative w-full h-auto max-w-xs md:max-w-full object-cover rounded-lg transition-all"
                  priority 
              />
              {/* Badge overlay */}
              <div className="absolute top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#e04b3d]" />
                <span className="text-sm font-semibold text-[#e04b3d]">Comfort Care</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Enhanced Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
          {/* Section tag */}
          <div className="inline-flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-[#e04b3d] rounded-full animate-pulse"></div>
            <span className="text-[#e04b3d] text-sm font-bold uppercase tracking-wider">
              About Us
            </span>
          </div>

          {/* Main heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold leading-[1.0]">
            Dentistry With
            <span className="block text-[#e04b3d] mt-1">
                Comfort Care
            </span>
          </h2>

          {/* Description */}
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            At{" "}
            <span className="font-bold text-[#e04b3d]">
              DR BHARAD&apos;S SMILEYWOOD
            </span>
            , we provide{" "}
            <span className="relative inline-block">
              <span className="relative z-10">dentistry with comfort care.</span>
              <span className="absolute bottom-1 left-0 w-full h-2 bg-red-200/50 -z-0"></span>
            </span>{" "}
            We&apos;re more than just a dental practice — we&apos;re compassionate and
            committed to helping you achieve lifelong oral health and a smile
            you&apos;re proud of.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-row-1 md:grid-cols-3 gap-4 pt-4">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-[#e04b3d]" />
              </div>
              <span className="text-sm font-semibold text-gray-800">Patient-Centered</span>
            </div>
            
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#e04b3d]" />
              </div>
              <span className="text-sm font-semibold text-gray-800">Trusted Care</span>
            </div>
            
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#e04b3d]" />
              </div>
              <span className="text-sm font-semibold text-gray-800">Modern Tech</span>
            </div>
          </div>

          {/* CTA Button */}
          <Link href="/about"
          className="group mt-6 bg-gradient-to-r from-[#e04b3d] to-[#c33d30] text-white px-6 py-4 rounded-full font-semibold   flex items-center gap-3 mx-auto md:mx-0 hover:shadow-2xl hover:shadow-red-500/30 transition-all duration-300 transform hover:scale-105 w-fit">
            Discover Our Story
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;