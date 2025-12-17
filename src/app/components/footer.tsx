import Image from "next/image";
import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import Buildify from "../components/buildify";

export default function Footer() {
  const [status, setStatus] = useState<{ isOpen: boolean; nextOpen: string }>({
    isOpen: false,
    nextOpen: "",
  });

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
      0: { open: [[10, 0]], close: [[13, 0]] }, // Sunday: 10am-1pm
      1: { open: [[9, 30], [17, 0]], close: [[13, 0], [21, 0]] }, // Monday: 9:30am-1pm, 5pm-9pm
      2: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Tuesday: 9:30am-1:30pm, 5pm-9pm
      3: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Wednesday: 9:30am-1:30pm, 5pm-9pm
      4: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Thursday: 9:30am-1:30pm, 5pm-9pm
      5: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Friday: 9:30am-1:30pm, 5pm-9pm
      6: { open: [[9, 30], [17, 0]], close: [[13, 30], [21, 0]] }, // Saturday: 9:30am-1:30pm, 5pm-9pm
    };

    const checkOpenStatus = () => {
      const now = new Date();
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
        // find next open time (today or upcoming days)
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
                  "Sun",
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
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
  }, []);

  return (
    // Added pb-20 (padding-bottom) to make space for the absolute logo on mobile
    <footer className="relative bg-gradient-to-r from-[#E93E3A] via-[#ED683C] to-[#F8C24A] text-white mt-20 pb-20 md:pb-0">
      {/* Curved background shape - hidden on mobile, appears on md+ */}
      {/* Adjusted height slightly */}
      <div className="hidden md:block absolute -top-12 left-0 w-full h-12 bg-gray-50 rounded-t-[50%]" />

      {/* Main content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          {/* Get in touch */}
          <div>
            <h3 className="text-xl font-bold mb-5 tracking-wide">Get in Touch</h3>
            <p className="text-sm leading-relaxed mb-6 opacity-95">
              MIG156, Vellalar St, Nolambur,<br />
              Ambattur Industrial Estate,<br />
              Chennai, Tamil Nadu 600037
            </p>
            <div className="space-y-3 text-sm">
              <a href="tel:9940614501" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <Phone size={18} className="flex-shrink-0" />
                <span>9940614501</span>
              </a>
              <a href="tel:7010040729" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <Phone size={18} className="flex-shrink-0" />
                <span>7010040729</span>
              </a>
              <a href="mailto:smileywood22@gmail.com" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <Mail size={18} className="flex-shrink-0" />
                <span>smileywood22@gmail.com</span>
              </a>
              <div className="flex items-center gap-3">
                <Clock size={18} className="flex-shrink-0" />
                <div>
                  <span
                    className={`font-semibold ${
                      status.isOpen ? "text-green-600" : "text-white"
                    }`}
                  >
                    {status.isOpen ? "Open" : "Closed"}
                  </span>
                  <span className="text-xs opacity-90 ml-2">{status.nextOpen}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xl font-bold mb-5 tracking-wide">Navigation</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-black hover:translate-x-1 inline-block transition-all duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-black hover:translate-x-1 inline-block transition-all duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/appointment" className="hover:text-black hover:translate-x-1 inline-block transition-all duration-200">
                  Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-5 tracking-wide">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-black hover:translate-x-1 inline-block transition-all duration-200">
                  Home
                </Link>
              </li>
              <li>
                {/* Assuming Testimonials is a section on the homepage */}
                <Link href="/#testimonials" className="hover:text-black hover:translate-x-1 inline-block transition-all duration-200">
                  Testimonials 
                </Link>
              </li>
            </ul>
          </div>

          {/* Appointment CTA */}
          <div>
            <h3 className="text-xl font-bold mb-5 tracking-wide">Book Your Visit</h3>
            <p className="text-sm mb-4 opacity-95">
              Ready for a brighter smile? Schedule your appointment today!
            </p>
            <Link href="/appointment">
              <button className="px-6 py-3 bg-white text-[#E93E3A] font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                Book an Appointment
              </button>
            </Link>
          </div>
        </div>

        {/* Copyright and Buildify - Responsive Layout */}
        <div className="relative text-sm mt-10 md:mt-12 pt-8 border-t border-white/20">
          {/* Mobile: Stacked vertically, centered */}
          <div className="flex flex-col items-center gap-3 md:hidden">
            <Buildify/>
            <p className="opacity-90 text-center">
              © Copyright {new Date().getFullYear()} – DR BHARAD&apos;S SMILEYWOOD. All rights reserved.
            </p>
            
          </div>
          
          {/* Desktop: Same line with copyright centered and Buildify on right */}
          <div className="hidden md:flex items-center justify-center">
            <p className="opacity-90">
              © Copyright {new Date().getFullYear()} – DR BHARAD&apos;S SMILEYWOOD. All rights reserved.
            </p>
            
            {/* Buildify Logo Watermark - Absolute Right on Desktop */}
            <div className="absolute right-0">
              <Buildify/>
            </div>
          </div>
        </div>
      </div>

      {/* --- Responsive Logo section below curve --- */}
      {/* SVG: Adjusted size and position for mobile vs desktop */}
      <svg
        className="absolute bottom-0 left-1/2 md:left-0 transform md:transform-none -translate-x-1/2 md:translate-x-0 
                   w-64 h-32 md:w-80 md:h-38 text-gray-50" // Changed background to gray-50
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
      >
        <path d="M0,80 C40,5 120,10 200,80 L0,110 Z" fill="currentColor" /> 
      </svg>
      
      {/* Logo Container: Adjusted size and position for mobile vs desktop */}
      {/* Centered on mobile, moved left on desktop */}
      <div className="absolute bottom-2 left-1/2 md:left-12 transform md:transform-none -translate-x-1/2 md:translate-x-0 flex items-center gap-2 z-20">
        <div className="relative w-14 h-14 md:w-16 md:h-16"> 
          <Image
            src="/assests/logo.jpeg" 
            alt="Smileywood Logo"
            fill
            className="rounded-full object-contain"
          />
        </div>
        {/* Text: Adjusted size for mobile vs desktop */}
        <div className="flex flex-col justify-center text-left group -space-y-1">
          <p className="text-xs md:text-sm font-semibold text-gray-600 tracking-wide uppercase transition-colors duration-300 leading-tight">
            Dr. Bharad&apos;s
          </p>
          <p className="text-sm md:text-lg font-extrabold bg-gradient-to-r from-[#e04b3d] via-[#d64538] to-[#c33d30] bg-clip-text text-transparent tracking-relaxed leading-tight">
            SMILEYWOOD
          </p>
        </div>
      </div>
    </footer>
  );
}