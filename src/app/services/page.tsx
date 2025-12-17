"use client";
import React, { useState, useEffect, useRef } from "react";
import { 
  Baby, 
  UserCheck, 
  Activity, 
  Crown, 
  Drill, 
  Smile, 
  AlignHorizontalJustifyStart, 
  Ruler, 
  Sun, 
  Scissors, 
  Users, 
  HeartPulse,
  Phone,
  Link,
  Syringe,
  Braces,
  Stethoscope
} from "lucide-react";
import { FaTooth, FaClinicMedical } from "react-icons/fa";           // Tooth / Root canal
import { GiToothbrush } from "react-icons/gi";     // Whitening / Hygiene
import Image from "next/image";
import Navbar from "../components/navbar2";
import Footer from "../components/footer";
import { ArrowRight, Heart, ShieldCheck, Sparkles } from "lucide-react";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <div className="animate-fadeIn" style={{ animationDelay: `${delay}s` }}>
    {children}
  </div>
);

export default function Home() {
  const services = [
    { title: "Specialized Kids Dental Care", icon: <Baby className="w-5 h-5" />, desc: "Gentle and caring dental treatment for children using child-friendly techniques and advanced equipment." },
    { title: "Specialized Geriatric Dental Care", icon: <ShieldCheck className="w-5 h-5" />, desc: "Comprehensive dental care tailored for elderly patients with special attention to comfort and health." },
    { title: "Gum Treatments", icon: <Stethoscope className="w-5 h-5" />, desc: "Advanced periodontal care to treat gum disease and maintain healthy gums for a lifetime." },
    { title: "Crown and Bridge", icon: <Crown className="w-5 h-5" />, desc: "Restore damaged teeth with durable crowns and bridges that look and feel natural." },
    { title: "Dental Implants", icon: <FaTooth />, desc: "Permanent tooth replacement solution with titanium implants for a natural-looking smile." },
    { title: "Smile Makeovers", icon: <Smile className="w-5 h-5" />, desc: "Complete smile transformation using cosmetic dentistry for a confident, beautiful smile." },
    { title: "Aligners", icon: <AlignHorizontalJustifyStart className="w-5 h-5" />, desc: "Clear, removable aligners to straighten teeth discreetly without traditional braces." },
    { title: "Braces", icon: <Sparkles className="w-5 h-5" />, desc: "Traditional and modern braces for effective teeth alignment and bite correction." },
    { title: "Teeth Whitening", icon: <GiToothbrush />, desc: "Professional whitening treatments for a brighter, more radiant smile in just one session." },
    { title: "Tooth Extraction and Filling", icon: <Syringe className="w-5 h-5" />, desc: "Gentle extractions and high-quality fillings using the latest pain-free techniques." },
    { title: "Dentures", icon: <FaClinicMedical />, desc: "Custom-fitted dentures for natural-looking, comfortable tooth replacement." },
    { title: "Root Canal Treatment", icon: <Drill className="w-5 h-5" />, desc: "Painless root canal therapy to save infected teeth and eliminate dental pain." },
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const galleryImages = [
    { src: '/assests/patient2.jpg', alt: ' ' },
    { src: '/assests/patient4.jpg', alt: ' ' },
    { src: '/assests/ptnt1.jpg', alt: ' ' },
    { src: '/assests/patient5.jpg', alt: ' ' },
    { src: '/assests/patient6.jpg', alt: ' ' },
    { src: '/assests/self.jpg', alt: ' ' },
    { src: '/assests/gallery9.png', alt: ' ' },
    { src: '/assests/gallery4.jpg', alt: ' ' },
    { src: '/assests/location2.jpg', alt: ' ' },
    { src: '/assests/clinic2.jpg', alt: ' ' },
    { src: '/assests/chaair.jpg', alt: ' ' },
    { src: '/assests/patient3.jpg', alt: ' ' },
    { src: '/assests/tools.jpg', alt: ' ' },
  ];

  // Auto-scroll functionality for mobile
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let scrollInterval: NodeJS.Timeout;
    const cardWidth = 272;
    let currentPosition = 0;
    let isPaused = false;

    const startAutoScroll = () => {
      scrollInterval = setInterval(() => {
        if (!isPaused && scrollContainer) {
          const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
          
          if (currentPosition >= maxScroll) {
            currentPosition = 0;
            scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            currentPosition += cardWidth;
            scrollContainer.scrollTo({ left: currentPosition, behavior: 'smooth' });
          }
        }
      }, 3000);
    };

    const handleInteractionStart = () => { isPaused = true; };
    const handleInteractionEnd = () => { isPaused = false; };

    startAutoScroll();

    const container = scrollContainer as HTMLElement;
    container.addEventListener('touchstart', handleInteractionStart);
    container.addEventListener('touchend', handleInteractionEnd);
    container.addEventListener('mousedown', handleInteractionStart);
    container.addEventListener('mouseup', handleInteractionEnd);
    container.addEventListener('mouseleave', handleInteractionEnd);

    return () => {
      clearInterval(scrollInterval);
      container.removeEventListener('touchstart', handleInteractionStart);
      container.removeEventListener('touchend', handleInteractionEnd);
      container.removeEventListener('mousedown', handleInteractionStart);
      container.removeEventListener('mouseup', handleInteractionEnd);
      container.removeEventListener('mouseleave', handleInteractionEnd);
    };
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 md:px-12 lg:px-16 py-8 sm:py-12 md:py-14 bg-gradient-to-br from-gray-50 via-red-50/30 to-gray-50">
        <div className="w-full md:w-1/2 space-y-3 sm:space-y-4 mb-6 md:mb-0">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-full mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-600 text-xs font-bold uppercase tracking-wider">
                Premium Dental Care
              </span>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-bold leading-tight">
              Patient Health is Our
              <span className="block text-orange-500 mt-1">Highest Priority</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.4}>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Experience the latest equipment, high-precision digital technologies, and best 
              achievements of modern dentistry. We create an unprecedented level of painlessness, 
              safety, and comfort for all our patients.
            </p>
          </FadeIn>
          <FadeIn delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
              <a href="/appointment">
                <button className="w-fit sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 text-sm font-semibold transform hover:scale-105 flex justify-center gap-2">
                Book an Appointment
                </button>
              </a>
              
              {/* <button className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-white border-2 border-red-500 text-red-500 rounded-full shadow hover:bg-red-50 transition-all duration-300 text-sm font-semibold">
                Learn More
              </button> */}
            </div>
          </FadeIn>
        </div>
        
        <FadeIn delay={0.3}>
          <div className="w-full md:w-1/2 mt-6 md:mt-0 flex justify-center md:justify-end">
            <div className="relative w-[320px] h-[220px] sm:w-[380px] sm:h-[260px] md:w-[700px] md:h-[380px] rounded-3xl overflow-hidden shadow-lg lg:translate-x-50">
              <Image
                src="/assests/patient3.jpg"
                alt="Dental clinic"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Services Section */}
      <section id="services" className="px-4 sm:px-6 md:px-12 lg:px-16 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <FadeIn>
              <div className="inline-flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-full mb-3">
                <Activity className="w-3 h-3 text-red-500" />
                <span className="text-red-600 text-xs font-bold uppercase tracking-wider">
                  Our Services
                </span>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
                High Quality <span className="text-orange-500">Services</span> for You
              </h2>
            </FadeIn>
            <FadeIn delay={0.4}>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Comprehensive dental solutions tailored to your needs
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {services.map((service, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="group p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white h-full flex flex-col">
                  {/* <div className="w-11 h-11 bg-gradient-to-br from-red-100 to-red-200 text-red-500 flex items-center justify-center rounded-xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div> */}
                  <h3 className="text-base sm:text-lg font-semibold mb-2 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed flex-grow">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="px-4 sm:px-6 md:px-12 lg:px-16 py-10 sm:py-14 bg-gradient-to-b from-white via-red-50/20 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <FadeIn delay={0.2}>
              <div className="inline-flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-full mb-3">
                {/* <Smile className="w-3 h-3 text-red-500" /> */}
                <span className="text-gray-800 text-5xl font-extrabold ">
                  Gallery
                </span>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
                Our Dental <span className="text-orange-500">Excellence</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.6}>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base px-4">
                Take a glimpse into our state-of-the-art facility and the beautiful smiles we create.
              </p>
            </FadeIn>
          </div>

          {/* Mobile: Auto-Scrolling Gallery */}
          <div className="block lg:hidden">
            <div 
              ref={scrollContainerRef}
              className="overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
            >
              <div className="flex gap-4 px-2" style={{ width: 'max-content' }}>
                {galleryImages.map((image, i) => (
                  <div
                    key={i}
                    className="relative flex-shrink-0 w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden shadow-xl"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt || 'Gallery Image'}
                      fill
                      className="object-cover"
                    />
                    {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-6">
                      <span className="text-white text-sm font-semibold">{image.alt}</span>
                    </div> */}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center mt-4 text-gray-500 text-xs sm:text-sm flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              Auto-scrolling • Touch to pause
            </div>
          </div>

          {/* Desktop: Hexagon Grid */}
          <div className="hidden lg:block">
            <div className="relative flex justify-center items-center mx-auto" style={{ maxWidth: '1000px', minHeight: '1400px' }}>
              {[
                {top: '0px', left: '50%', count: 1, startIndex: 9, translate: '-50%' },
                { top: '280px', left: '50%', count: 2, startIndex: 0, translate: '-50%' },
                { top: '560px', left: '50%', count: 3, startIndex: 2, translate: '-50%' },
                { top: '840px', left: '50%', count: 2, startIndex: 5, translate: '-50%' },
                { top: '1120px', left: '50%', count: 1, startIndex: 7, translate: '-50%' },
              ].map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className="absolute flex justify-center gap-3"
                  style={{ top: row.top, left: row.left, transform: `translateX(${row.translate})` }}
                >
                  {galleryImages.slice(row.startIndex, row.startIndex + row.count).map((image, i) => {
                    const actualIndex = row.startIndex + i;
                    return (
                      <div
                        key={i}
                        className="relative cursor-pointer transition-all duration-300 overflow-hidden"
                        style={{
                          width: '320px',
                          height: '320px',
                          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                          transform: hoveredIndex === actualIndex ? 'scale(1.08)' : 'scale(1)',
                        }}
                        onMouseEnter={() => setHoveredIndex(actualIndex)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                          <span className="text-white text-sm font-semibold">{image.alt}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2 items-center justify-center mt-8 translate-y-7">
              <a href="/appointment">
                <button className="group mt-6 bg-gradient-to-r from-[#e04b3d] to-[#c33d30] text-white px-6 py-4 rounded-full font-semibold   flex items-center gap-3 mx-auto md:mx-0 hover:shadow-2xl hover:shadow-red-500/30 transition-all duration-300 transform hover:scale-105 w-fit">
                  Book Your Appointment Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </a>
              
        </div>
      </section>


      <Footer />
      
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scroll-smooth {
          scroll-behavior: smooth;
        }
      `}</style>
    </main>
  );
}