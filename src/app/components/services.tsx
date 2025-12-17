import React from 'react';
import { Stethoscope, Baby, Users, HeartPulse, Smile, Crown } from 'lucide-react'; // Example icons
// import { useNavigate } from 'react-router-dom';
import Link from 'next/link';
// --- Reusable Service Card Sub-Component ---
interface ServiceCardProps {
  // icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description }) => (
  <div className="bg-white p-6 rounded-lg text-left space-y-3">
    {/* <div className="inline-block p-3 bg-red-100 rounded-lg">
      {icon}
    </div> */}
    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </div>
);

// --- Main Services Component ---
const Services = () => {
  const serviceList = [
    {
      icon: Users,
      title: 'Specialized Kids Dental Care',
      description: 'Full restoration of the chewing function and aesthetics of patient smile regardless of his age in any clinical situation.',
      image: '/images/kids-dental.jpeg'
    },
    {
      icon: Stethoscope,
      title: 'Specialized Geriatric Dental Care',
      description: 'Full restoration of the chewing function and aesthetics of patient smile regardless of his age in any clinical situation.',
      image: '/images/geriatric-dental.jpeg'
    },
    {
      icon: HeartPulse,
      title: 'Gum Treatments',
      description: 'Full restoration of the chewing function and aesthetics of patient smile regardless of his age in any clinical situation.',
      image: '/images/gum-treatment.jpeg'
    },
    {
      icon: Crown,
      title: 'Crown and Bridge',
      description: 'Full restoration of the chewing function and aesthetics of patient smile regardless of his age in any clinical situation.',
      image: '/images/crown-bridge.jpeg'
    },
    {
      icon: Baby,
      title: 'Dental Implants',
      description: 'Full restoration of the chewing function and aesthetics of patient smile regardless of his age in any clinical situation.',
      image: '/images/dental-implants.jpeg'
    },
    {
      icon: Smile,
      title: 'Smile Makeovers',
      description: 'Full restoration of the chewing function and aesthetics of patient smile regardless of his age in any clinical situation.',
      image: '/assests/teeth.jpg'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center mb-4 text-gray-800">Our Services</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Comprehensive dental care tailored to meet your unique needs
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceList.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer h-80"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Icon - Top Right */}
                {/* <div className="absolute top-4 right-4 z-10">
                  <div className="p-3 bg-white rounded-lg shadow-lg transform transition-all duration-300 group-hover:scale-110">
                    <IconComponent className="w-6 h-6 text-orange-500" />
                  </div>
                </div> */}
                
                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-6">
                  <div className="bg-white rounded-lg p-5 shadow-xl transform transition-all duration-300 group-hover:shadow-2xl">
                    <h3 className="text-xl font-bold mb-3 text-gray-800 transition-colors duration-300 group-hover:text-orange-500">
                      {service.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* View More Button */}
        <div className="flex justify-center mt-12">
          <a 
            href="/services"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-orange-500 text-white font-semibold rounded-lg shadow-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl no-underline"
          >
            View More Services
            <svg 
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;