"use client";
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface RevealImageProps {
  imageSrc: string;
  alt: string;
  height?: string;
  revealDirection?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
  children?: React.ReactNode;
}

const RevealImage: React.FC<RevealImageProps> = ({ 
  imageSrc, 
  alt, 
  height = "h-[600px]", 
  revealDirection = 'bottom',
  className = "",
  children
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Calculate how much of the element is visible
        const elementTop = rect.top;
        const elementHeight = rect.height;
        
        // Start revealing when element enters viewport
        if (elementTop < windowHeight && elementTop > -elementHeight) {
          const visibleHeight = Math.min(windowHeight - elementTop, elementHeight);
          const progress = Math.max(0, Math.min(1, visibleHeight / elementHeight));
          setRevealProgress(progress);
          
          // Apply clip-path directly to DOM element
          if (imageRef.current) {
            const clipPath = getClipPath(progress);
            imageRef.current.style.clipPath = clipPath;
          }
        } else if (elementTop <= -elementHeight) {
          // Fully revealed when scrolled past
          setRevealProgress(1);
          if (imageRef.current) {
            imageRef.current.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
          }
        } else {
          // Not yet visible
          setRevealProgress(0);
          if (imageRef.current) {
            imageRef.current.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getClipPath = (progress: number) => {
    const percentage = progress * 100;
    
    switch (revealDirection) {
      case 'top':
        return `polygon(0% ${100 - percentage}%, 100% ${100 - percentage}%, 100% 100%, 0% 100%)`;
      case 'bottom':
        return `polygon(0% 0%, 100% 0%, 100% ${percentage}%, 0% ${percentage}%)`;
      case 'left':
        return `polygon(${100 - percentage}% 0%, 100% 0%, 100% 100%, ${100 - percentage}% 100%)`;
      case 'right':
        return `polygon(0% 0%, ${percentage}% 0%, ${percentage}% 100%, 0% 100%)`;
      default:
        return `polygon(0% 0%, 100% 0%, 100% ${percentage}%, 0% ${percentage}%)`;
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`relative ${height} ${className}`}
    >
      {/* Background Image with Reveal Effect */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full transition-all duration-100 ease-out"
      >
        <Image
          src={imageSrc}
          alt={alt}
          fill
          className="object-cover"
          priority
        />
      </div>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      
      {/* Content */}
      {children && (
        <div className="relative z-10 flex items-center justify-center h-full">
          {children}
        </div>
      )}
    </div>
  );
};

export default RevealImage;
