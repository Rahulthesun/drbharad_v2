"use client";
import React, { useState } from "react";
import { Facebook, Instagram, Twitter, CheckCircle2 } from "lucide-react";
import Navbar from "../components/navbar2"; // Corrected import path
import Footer from "../components/footer";   // Corrected import path
import { useRouter } from "next/navigation";
import { SiGoogle, SiWhatsapp } from 'react-icons/si';
import Image from "next/image";

const AboutUs = () => {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);

  const fullText = `Dr. P R Bharadwaj, BDS, brings warmth and expertise to every smile, with six years of experience in root canal therapy, implantology, pediatric, and geriatric dentistry. Known for creating a welcoming environment, Dr. Bharadwaj transforms dental visits into positive experiences—making children laugh and feel at home, and providing seniors with gentle, personalized care that preserves oral health and helps maintain confident, happy smiles. Whether working with playful kids or respected elders, Dr. Bharadwaj’s patient-first approach ensures comfort, trust, and understanding at every step of treatment, guiding every patient towards a healthier, brighter smile.`;
  
  // Made the short text smaller
  const shortText = fullText.substring(0, 120) + "..."; 
  const [currentImage, setCurrentImage] = useState(0);
  const images = [
    "/assests/location.jpg",
    "/assests/clinic2.jpg",
    "/assests/self3.jpg",
    "/assests/location2.jpg",
    "/assests/clnc2.png",
    "/assests/clnc1.png",
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000); // switches every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left - Dental Clinic Image */}
          {/* Auto-Sliding Location Image Carousel */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-square">
              {/* Carousel logic */}
              {[
                "/assests/location.jpg",
                "/assests/clinic2.jpg",
                "/assests/self3.jpg",
                "/assests/location2.jpg",
                "/assests/clnc2.png",
                "/assests/clnc1.png"
              ].map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt={`Clinic view ${index + 1}`}
                  fill
                  className={`object-cover rounded-3xl absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentImage ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Decorative gradient circle */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full opacity-20 blur-2xl"></div>
          </div>


          {/* Right - Clinic Info */}
          <div className="space-y-4 sm:space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-gray-900">
              <span>Dr. Bharad&apos;s</span> <span>SMILEYWOOD</span>
            </h1>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900">
              <span className="text-orange-500">Dental &</span>
              <span className="text-orange-500 font-manrope"> Implant Centre</span> 
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Dr. Bharad&apos;s is your premier destination for exceptional dental
              care and implant treatments. We are committed to providing
              multi-specialty treatments on all kinds of dental problems and
              maintaining the highest standards of professional ethics.
            </p>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 flex-shrink-0 mt-1" />
                <p className="text-sm sm:text-base text-gray-700">
                  Comprehensive dental care for the whole family
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 flex-shrink-0 mt-1" />
                <p className="text-sm sm:text-base text-gray-700">
                  Advanced technology for precise diagnostics
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 flex-shrink-0 mt-1" />
                <p className="text-sm sm:text-base text-gray-700">
                  Painless treatment options available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Dentist Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Meet Our{" "}
              <span className="text-orange-500 border-b-4 border-orange-500">
                Dentist
              </span>
            </h2>
          </div>

          {/* This is the 2-column grid. The structural error is fixed. */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            
            {/* Doctor Info - Shows SECOND on mobile, FIRST on desktop */}
            <div className="bg-gradient-to-br from-orange-50 to-white rounded-3xl p-6 sm:p-8 shadow-lg order-last lg:order-first">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Dr. <span className="text-orange-500">P. R. Bharadwaj</span>
              </h3>

              <div className="bg-orange-100 inline-block px-4 py-2 rounded-lg mb-4 sm:mb-6">
                <p className="text-orange-700 font-semibold">BDS</p>
              </div>

              <p className="mb-4 sm:mb-6 font-extrabold text-[#e04b3d] text-sm sm:text-base">
                ROOT CANAL SPECIALIST AND IMPLANTOLOGIST
              </p>

              {/* --- "Read More" Logic Updated --- */}
              <div className="text-gray-600 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                {/* Mobile: "Read More" button logic */}
                <div className="lg:hidden">
                  <p>
                    {isExpanded ? fullText : shortText}
                  </p>
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-orange-500 font-semibold hover:text-orange-600 transition-colors mt-2 inline-flex items-center gap-1"
                  >
                    {isExpanded ? 'Read Less' : 'Read More'}
                    <span className="text-lg">{isExpanded ? '↑' : '→'}</span>
                  </button>
                </div>
                
                {/* Desktop: Full text, no button */}
                <p className="hidden lg:block">
                  {fullText}
                </p>
              </div>
              {/* --- End of "Read More" Logic --- */}

              <button
                onClick={() => router.push("/appointment")}
                className="w-full sm:w-auto bg-gradient-to-r from-orange-400 to-orange-600 text-white font-semibold py-3 px-6 sm:px-8 rounded-full shadow-lg hover:shadow-xl hover:from-orange-500 hover:to-orange-700 transition-all duration-300"
              >
                Schedule a Consultation
              </button>
            </div>

            {/* Doctor Photo - Shows FIRST on mobile, SECOND on desktop */}
            <div className="relative flex justify-center order-first lg:order-last">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full blur-3xl opacity-20 -z-10"></div>
                <div className="absolute -top-3 -right-11 sm:-top-4 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 bg-orange-500 rounded-full flex items-center justify-center shadow-lg z-20">
                  <span className="text-white font-bold text-xs sm:text-sm text-center px-2">
                    6+ Years
                    <br />
                    Experience
                  </span>
                </div>
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 sm:border-8 border-white z-10">
                  <Image
                    src="/assests/self2.jpg" // Corrected path
                    alt="Dr. Bharad"
                    fill
                    className="object-cover" // Removed redundant w-full h-full
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 mt-8 sm:mt-12">
            <a
              href="https://www.google.com/search?q=dr+bharad+smilywood&sca_esv=117495dd1a9b1450&source=hp&ei=Ut4BabWYAvfG4-EPzeDu2Aw&iflsig=AOw8s4IAAAAAaQHsYisq3oNf8XtjrwtqXGoKcBCsnO_t&ved=0ahUKEwi1id2UjMmQAxV34zgGHU2wG8sQ4dUDCBo&uact=5&oq=dr+bharad+smilywood&gs_lp=Egdnd3Mtd2l6IhNkciBiaGFyYWQgc21pbHl3b29kMgUQABjvBTIFEAAY7wUyBRAAGO8FMggQABiABBiiBDIFEAAY7wVI7EBQAFjHPnAAeACQAQCYAb4BoAHQE6oBBDAuMTm4AQPIAQD4AQGYAhOgArAUwgIFEAAYgATCAg4QABiABBiKBRixAxiDAcICCxAAGIAEGLEDGIMBwgIOEC4YgAQYsQMYxwEY0QPCAggQABiABBixA8ICBRAuGIAEwgIIEC4YsQMYgATCAggQLhiABBixA8ICERAuGIAEGLEDGMcBGNEDGNQCwgILEC4YgAQYxwEY0QPCAg4QLhiABBjHARivARiOBcICCxAuGIAEGLEDGIMBwgILEC4YgAQYxwEYrwHCAg0QLhiABBgKGMcBGK8BwgIHEAAYgAQYCsICAhAmwgINEC4YDRivARjHARiABMICBxAAGIAEGA3CAgYQABgWGB7CAgcQLhiABBgNwgIGEAAYHhgNwgIHECEYChigAcICBRAhGJ8FwgIIEAAYCBgeGA2YAwCSBwQwLjE5oAfyxAGyBwQwLjE5uAewFMIHCDEuMTEuNi4xyAc7&sclient=gws-wiz"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-orange-400 rounded-full text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center justify-center"
            >
              <SiGoogle size={18}/>
            </a>
            <a
              href="https://www.instagram.com/dr_bharads_smileywood/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-orange-400 rounded-full text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center justify-center"
            >
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://wa.me/919940614501"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-orange-400 rounded-full text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-3CSS-in-JS0 flex items-center justify-center"
            >
              <SiWhatsapp size={18}/>
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AboutUs;

