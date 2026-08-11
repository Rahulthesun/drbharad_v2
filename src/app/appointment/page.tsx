"use client";
import React, { useState, useEffect } from "react"; // 1. Added useState and useEffect imports
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Navbar from "../components/navbar2"; // Assuming this is correct path
import Footer from "../components/footer";   // Assuming this is correct path
import FadeIn from "../components/fadein"; // Assuming this component exists
import Image from "next/image"; // 2. Imported Next.js Image

export default function Appointment() {
  const [status, setStatus] = useState<{ isOpen: boolean; nextOpen: string }>({
    isOpen: false,
    nextOpen: "",
  });

  // 3. Moved all clock logic INSIDE the component
  useEffect(() => {
    const formatTime = (h: number, m: number) => {
      const period = h >= 12 ? "PM" : "AM";
      const hour12 = h % 12 || 12;
      const minStr = m.toString().padStart(2, "0");
      return `${hour12}:${minStr} ${period}`;
    };

    const schedule: Record<
      number,
      { open: [number, number][]; close: [number, number][] }
    > = {
      0: { open: [[10, 0]], close: [[13, 0]] }, // Sunday
      1: { open: [[9, 30], [17, 0]], close: [[13, 0], [21, 0]] }, // Monday
      2: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Tuesday
      3: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Wednesday
      4: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Thursday
      5: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Friday
      6: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Saturday
    };

    const checkOpenStatus = () => {
      const now = new Date();
      // Simulating IST for example, replace with your target timezone logic if needed
      // const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      const day = now.getDay();
      const hour = now.getHours();
      const minute = now.getMinutes();

      const todaySchedule = schedule[day];
      let isOpen = false;
      let nextOpen = "";

      if (todaySchedule) {
        for (let i = 0; i < todaySchedule.open.length; i++) {
          const [oH, oM] = todaySchedule.open[i];
          const [cH, cM] = todaySchedule.close[i];

          if (
            (hour > oH || (hour === oH && minute >= oM)) &&
            (hour < cH || (hour === cH && minute < cM))
          ) {
            isOpen = true;
            nextOpen = `Closes ${formatTime(cH, cM)}`;
            break;
          }
        }
      }

      if (!isOpen) {
        for (let i = 0; i < 7; i++) {
          const nextDay = (day + i) % 7;
          const daySchedule = schedule[nextDay];
          if (daySchedule && daySchedule.open.length > 0) {
            for (let j = 0; j < daySchedule.open.length; j++) {
              const [oH, oM] = daySchedule.open[j];
              if (i === 0 && (hour < oH || (hour === oH && minute < oM))) {
                nextOpen = `Opens ${formatTime(oH, oM)} today`;
                i = 7; // break outer loop
                break;
              } else if (i > 0) {
                const weekdayNames = [
                  "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat",
                ];
                nextOpen = `Opens ${formatTime(oH, oM)} ${weekdayNames[nextDay]}`;
                i = 7;
                break;
              }
            }
          }
        }
      }

      setStatus({ isOpen, nextOpen });
    };

    checkOpenStatus();
    const timer = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(timer);
  }, []); // This useEffect will run once when the component mounts

  const whatsappNumber = "7010040729";
  const address =
    "MIG 156, Vellalar Street, Nolambur, Chennai (near to VGN LA Paraisienne Apartment), Mogappair, Tiruvallur, PIN: 600037";
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    address
  )}`;

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=Hello%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment.%20Please%20let%20me%20know%20the%20available%20time%20slots.%20Thank%20you`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleMapClick = () => {
    window.open(
      "https://www.google.com/maps/place/Dr.Bharad's+Smileywood/@13.0788171,80.1627501,17z/data=!3m1!4b1!4m6!3m5!1s0x3a5263089fba4717:0x45389fa96ba8831b!8m2!3d13.0788119!4d80.165325!16s%2Fg%2F11pvt66h1c?entry=tts&g_ep=EgoyMDI1MTAyOS4yIPu8ASoASAFQAw%3D%3D&skid=40f8ab42-60b6-4450-a121-685b0dcd40ba", "_blank");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section - Fixed mobile responsiveness */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text comes first on mobile */}
          <div className="flex flex-col justify-center h-full lg:order-last lg:pl-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 sm:mb-6 leading-tight">
                Book Your Dental Appointment
              </h1>
            </motion.div>

            <FadeIn delay={0.6}>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Get in touch with our dental experts through WhatsApp. Fast,
                convenient, and secure. We&apos;re here to help you achieve your
                perfect smile.
              </p>
            </FadeIn>
          </div>

          {/* Right Side - QR and Button comes second on mobile */}
          <div className="space-y-6 lg:order-first">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}>
              <div className="border-2 border-orange-500 rounded-xl p-4 sm:p-6 w-full max-w-sm mx-auto">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-black">
                    Book via WhatsApp
                  </h3>
                </div>

                {/* QR Code */}
                <div className="bg-white rounded-xl border-2 border-gray-200 mb-6 overflow-hidden">
                  {/* 4. Fixed <img> tag */}
                  <Image
                    src="/assests/drbharads_updatedqr.png" 
                    alt="WhatsApp QR Code"
                    width={400}
                    height={400}
                    className="w-full h-auto"
                  />
                </div>

                <p className="text-xs sm:text-sm text-gray-600 text-center mb-6">
                  Scan the QR code with your phone camera or click the button
                  below
                </p>

                {/* WhatsApp Button */}
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-xl flex items-center justify-center space-x-2 transition mb-4"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                  <span className="text-sm sm:text-base">Open WhatsApp Chat</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative h-64 sm:h-80 md:h-96 mb-12 sm:mb-16 mx-4 sm:mx-6 md:mx-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative h-full cursor-pointer group overflow-hidden rounded-xl sm:rounded-2xl shadow-xl"
          onClick={handleMapClick}
        >
          {/* 4. Fixed <img> tag */}
          <Image
            src="/assests/map.png" 
            alt="Location Map"
            fill
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white bg-opacity-90 px-4 sm:px-8 py-4 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transform scale-95 group-hover:scale-100 transition-all duration-300 flex items-center justify-center">
            <p className="text-sm sm:text-base font-semibold text-gray-800 flex items-center space-x-2">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 flex-shrink-0" />
              <span>Click to open in Google Maps</span>
            </p>
          </div>
        </motion.div>

        {/* Contact Card Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl max-w-[calc(100%-2rem)] sm:max-w-xs"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6">Contacts</h3>
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-start space-x-2 sm:space-x-3">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mt-1 flex-shrink-0" />
              <p className="text-xs sm:text-sm leading-relaxed">
                MIG156, Vellalar St, Nolambur,
                <br />
                Ambattur Industrial Estate,
                <br />
                Chennai, Tamil Nadu 600037
              </p>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <a href="tel:9940614501" className="text-xs sm:text-sm hover:underline">
                9940614501
              </a>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <a href="tel:7010040729" className="text-xs sm:text-sm hover:underline">
                7010040729
              </a>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <a
                href="mailto:smileywood22@gmail.com"
                className="text-xs sm:text-sm hover:underline break-all"
              >
                smileywood22@gmail.com
              </a>
            </div>
            {/* 5. Connected the clock logic */}
            <div className="flex items-center gap-3">
              <Clock size={18} className="flex-shrink-0" />
              <div className="text-xs sm:text-sm">
                <span
                  className={`font-medium ${
                    status.isOpen ? "text-white" : "text-white"
                  }`}
                >
                  {status.isOpen ? "Open" : "Closed"}
                </span>
                <span className="opacity-90 ml-2">{status.nextOpen}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}

