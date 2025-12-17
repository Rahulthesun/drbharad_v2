"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const ScreenLoader = () => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Simulate a gradual loading bar with smooth acceleration
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsComplete(true);
          return 100;
        }
        // Accelerating progress for smoother feel
        const increment = prev < 60 ? 2 : prev < 90 ? 3 : 5;
        return Math.min(prev + increment, 100);
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#E93E3A] via-[#ED683C] to-[#F8C24A] transition-opacity duration-700 ${
        isComplete ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-300" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Logo with enhanced animation */}
        <div className="relative">
          {/* Rotating ring around logo */}
          <div className="absolute inset-0 -m-4">
            <div className="w-full h-full border-4 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
          
          <div className="relative transform transition-all duration-500 hover:scale-105">
            <Image
              src="/assests/logo.jpeg"
              width={160}
              height={160}
              alt="Loading..."
              priority
              className="rounded-full shadow-2xl ring-4 ring-white/50"
            />
          </div>
        </div>

        {/* Brand name with staggered animation */}
        <div className="text-center space-y-0.5 leading-1">
          <div className="text-2xl font-bold text-white tracking-light animate-fade-in">
            Dr BHARAD&apos;S
          </div>
          <div className="text-3xl font-extrabold text-white tracking-light animate-fade-in-delay">
            SMILEYWOOD
          </div>
          <div className="text-sm text-white/90 mt-2 font-light tracking-widest animate-fade-in-delay-2">
            DENTISTRY WITH COMFORT CARE
          </div>
        </div>

        {/* Enhanced progress bar */}
        <div className="w-72 space-y-2 mt-4">
          <div className="relative h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
            {/* Background shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            
            {/* Progress fill */}
            <div
              className="h-full bg-gradient-to-r from-white via-white/95 to-white rounded-full transition-all duration-300 ease-out shadow-lg relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              {/* Glowing effect on progress bar */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer-fast" />
            </div>
          </div>
          
          {/* Progress percentage */}
          <div className="text-center text-white/90 text-sm font-semibold tabular-nums">
            {progress}%
          </div>
        </div>

        {/* Loading text */}
        <div className="text-white/80 text-sm font-medium flex items-center gap-2 mt-2">
          <span>Loading</span>
          <div className="flex gap-1">
            <span className="animate-bounce" style={{ animationDelay: "0ms" }}>.</span>
            <span className="animate-bounce" style={{ animationDelay: "150ms" }}>.</span>
            <span className="animate-bounce" style={{ animationDelay: "300ms" }}>.</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-fade-in-delay {
          animation: fade-in 0.6s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-fade-in-delay-2 {
          animation: fade-in 0.6s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-shimmer-fast {
          animation: shimmer 1s infinite;
        }

        .delay-300 {
          animation-delay: 300ms;
        }
      `}</style>
    </div>
  );
};

export default ScreenLoader;