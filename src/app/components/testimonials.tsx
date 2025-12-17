"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import Link from "next/link";

interface Testimonial {
  quote: string;
  author: string;
  avatarSrc: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Dr. Bharad's Smileywood is an outstanding dentist. The office staff is friendly and appointments always start on time. Dr. Bharad is not only highly skilled but also has a gentle touch that makes procedures painless. He takes the time to explain everything clearly and answer all questions, making me feel comfortable and well-informed. Highly recommend!",
    author: "Selvakumari S",
    avatarSrc: "/assests/Selvakumari-tstmnl1.png",
  },
  {
    quote:
      "I had my tooth extraction done yesterday, and the whole process was incredibly smooth. This was my first time getting dental treatment, and I was honestly very nervous. But to my surprise, it was completely painless!",
    author: "Freeda",
    avatarSrc: "/assests/freeda-tstmnl2.png",
  },
  {
    quote:
      "I faced this problem for 2 years, then I met Dr. Bharad's Smileywood, and he fixed my problem in just 2 days. I'm so grateful to him for his amazing work!",
    author: "Kasthuri A",
    avatarSrc: "https://lh3.googleusercontent.com/a-/ALV-UjWSb4B88-VBPEHM8R8fZxmZZx_Wg8WUjHv2IIGCU_vFwlCXRywr=w108-h108-p-rp-mo-br100",
  },
  {
    quote:
      "The atmosphere of the clinic is great. Doctor explains the procedure clearly and makes the patient feel comfortable and confident. The place is spotless and welcoming.",
    author: "Ruba Srinivasan",
    avatarSrc: "/assests/ruba-tstmnl4.png",
  },
  {
    quote:
      "I had to get inplant surgery l done for my tooth. Visited Dr Bharad. He was very professional in his approach and explained the process clearly. The surgery was successfully and painless. I am happy to recomend his service.",
    author: "Vaidegi Iswarya",
    avatarSrc: "/assests/vaidegi-tstmnl5.png",
  },
];

import { Variants } from "framer-motion";

const variants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.0, 0.0, 0.2, 1], // easeOut equivalent
    },
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    scale: 0.9,
    transition: {
      duration: 0.6,
      ease: [0.4, 0.0, 1, 1], // easeIn equivalent
    },
  }),
};


const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-b from-orange-50 to-white overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h3 className="text-gray-800 font-extrabold text-5xl mb-2">
          Testimonials
        </h3>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 border-orange-500">
          What Our Patients Say
        </h2>

        {/* --- Testimonial Container --- */}
        <div className="relative flex items-center justify-center overflow-hidden h-[420px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-full"
            >
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex flex-col items-center justify-between mx-auto max-w-2xl h-fit">
                <Quote className="w-8 h-8 text-orange-400 mb-4 opacity-70" />
                <p className="text-gray-700 text-base mb-6 leading-relaxed">
                  {testimonials[activeIndex].quote}
                </p>
                <div className="flex items-center justify-center">
                  <Image
                    src={testimonials[activeIndex].avatarSrc}
                    alt={testimonials[activeIndex].author}
                    width={56}
                    height={56}
                    className="rounded-full mr-3 object-cover border-2 border-white shadow"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-800">
                      {testimonials[activeIndex].author}
                    </h4>
                    <div className="flex text-yellow-500 text-xs">
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* --- Controls --- */}
        <div className="flex justify-center mt-10 space-x-3">
          {testimonials.map((_, i) => (
            <button

              key={i}
              onClick={() => {
                setDirection(i > activeIndex ? 1 : -1);
                setActiveIndex(i);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "bg-orange-500 scale-125"
                  : "bg-gray-400 hover:bg-gray-600"
              }`}
            >.</button>
          ))}
        </div>

        {/* --- Navigation Buttons --- */}
        <div className="absolute left-0 right-0 flex justify-between px-6 top-1/2 -translate-y-1/2">
          <button
            onClick={prevTestimonial}
            className="bg-white/70 hover:bg-white text-gray-700 p-2 rounded-full shadow transition"
          >
            ‹
          </button>
          <button
            onClick={nextTestimonial}
            className="bg-white/70 hover:bg-white text-gray-700 p-2 rounded-full shadow transition"
          >
            ›
          </button>
        </div>
        {/* --- View All Reviews Button --- */}
        <div className="mt-12">
          <Link
            href="https://www.google.com/search?q=dr+bharad+smilywood&sca_esv=4acce884baa46368&authuser=3&sxsrf=AE3TifOrIEpLAt-GVtGF28gLMNs1U709Qg%3A1761116490910&source=hp&ei=SoH4aO7yNMTX1e8P5YPPkQ4&iflsig=AOw8s4IAAAAAaPiPWtRd3ZeQOWYLCK4KqMkxtkL6rbLo&oq=dr+bharad+smilywoo&gs_lp=Egdnd3Mtd2l6IhJkciBiaGFyYWQgc21pbHl3b28qAggAMgcQIRigARgKMgcQIRigARgKSNtkUABYlVBwA3gAkAEAmAGAAqAB2xSqAQYyLjE4LjG4AQPIAQD4AQGYAhigAusVqAIKwgIKECMYgAQYJxiKBcICBBAjGCfCAggQABiABBixA8ICDhAuGIAEGLEDGIMBGIoFwgIOEC4YgAQYsQMYigUYjQbCAg4QLhiABBixAxjRAxjHAcICBRAAGIAEwgIOEAAYgAQYsQMYgwEYigXCAhMQABiABBixAxiDARiKBRhGGPsBwgIUEC4YgAQYsQMYgwEYxwEYjgUYrwHCAgsQABiABBixAxiDAcICBRAuGIAEwgIIEC4YgAQYsQPCAgcQIxgnGOoCwgIREC4YgAQYsQMYgwEYigUYjQbCAhEQLhiABBixAxjRAxjUAhjHAcICCxAuGIAEGNEDGMcBwgIREAAYgAQYsQMYgwEYigUYjQbCAgsQLhiABBixAxiDAcICDhAuGIAEGMcBGI4FGK8BwgILEC4YgAQYxwEYrwHCAg0QLhiABBjHARgKGK8BwgIHEAAYgAQYCsICAhAmwgIIEAAYgAQYogTCAg0QLhiABBjHARgNGK8BwgIHEAAYgAQYDcICBhAAGBYYHsICCBAAGAgYDRgewgIFECEYnwWYAwTxBX9DzenN9kebkgcGNC4xOC4yoAfnjAKyBwYxLjE4LjK4B9cVwgcIMC43LjE1LjLIB2E&sclient=gws-wiz&zx=1761116509093&no_sw_cr=1#lrd=0x3a5263089fba4717:0x45389fa96ba8831b,1,,,,"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full shadow-md transition-all duration-300"
          >
            View All Reviews on Google
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
