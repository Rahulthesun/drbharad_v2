import Image from "next/image";
import React from "react";

const Buildify = () => {
  return (
    <>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&display=swap');
      `}</style>
      {/* This is a link to the builder's website */}
      <a 
        href="https://buildify-web.com" // Change this to the correct URL
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex items-center gap-1.5 md:gap-2 group"
        style={{ fontFamily: 'Manrope, sans-serif' }}
      >
        <span className="text-sm md:text-xs text-white opacity-90 group-hover:opacity-100 transition-opacity font-semibold">
          Built by          
        </span>
        {/* Add the Buildify_Web logo to your public/assets/ folder */}
        <div className="bg-black rounded-full mr-0">
          <Image 
          src="/assests/buildify-logo.jpg" 
          alt="Buildify_Web Logo"
          width={32}
          height={32}
          className="rounded-full p-1 mr-0 w-5 h-5 md:w-6 md:h-6"
          />
        </div>
        
        <span className="text-base md:text-sm font-bold text-white opacity-95 group-hover:opacity-100 transition-opacity ml-0">
          Buildify Web
        </span>
      </a>
    </>
  );
};

export default Buildify;