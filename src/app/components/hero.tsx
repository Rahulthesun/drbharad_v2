import React from 'react';
import Image from 'next/image';

// --- Reusable Stat Item Sub-Component (No changes needed here) ---
interface StatItemProps {
  value: string;
  label: string;
  isRedDot?: boolean;
  align?: 'left' | 'right';
}

const StatItem: React.FC<StatItemProps> = ({ value, label, isRedDot = false, align = 'left' }) => (
  <div className={`flex flex-col space-y-1 ${align === 'right' ? 'items-end' : 'items-start'}`}>
    <div className={`flex items-center ${align === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
      {isRedDot && <span className={`w-2 h-2 bg-[#f06e40] rounded-full ${align === 'right' ? 'ml-2' : 'mr-2'}`}></span>}
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
    <p className="text-sm text-gray-600 leading-tight">{label}</p>
  </div>
);


// --- Main Stats Section Component (Simplified) ---
const StatsSection = () => {
  return (
    // This section provides the background and spacing for your card.
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* This is the white card with the 3-column grid layout. */}
        {/* It sits below the Hero section, allowing you to scroll down to it. */}
        <div className="bg-transparent rounded-lg shadow-xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          {/* Left Column: Contains two stats, spaced apart vertically. */}
          <div className="flex flex-col justify-around h-full space-y-8">
            <StatItem value="4K+" label="Patients Treated" isRedDot />
            <StatItem value="12+" label="Dental Care Plans" isRedDot/>
          </div>

          {/* Middle Column: The image. It appears first on mobile. */}
          <div className="md:col-span-1 flex justify-center order-first md:order-none">
            <Image
              // Using a placeholder image. Replace with your own.
              src="/assests/stock.jpg"
              alt="Doctor treating patient"
              width={400}
              height={500}
              className="w-full h-auto max-w-xs md:max-w-full object-cover rounded-lg shadow-md"
              priority 
            />
          </div>

          {/* Right Column: Contains two right-aligned stats. */}
          <div className="flex flex-col justify-around h-full space-y-8 text-right">
            <StatItem value="15+" label="Years of Experience" isRedDot align="right" />
            <StatItem value="100%" label="Patients Satisfaction" isRedDot align="right" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

