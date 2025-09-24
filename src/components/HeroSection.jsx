import React from "react";
import { CheckCircleIcon, StarIcon, UserGroupIcon, ClockIcon } from "@heroicons/react/24/solid";

export default function HeroSection() {


  const features = [
    { icon: CheckCircleIcon, text: "Certified Professionals" },
    { icon: StarIcon, text: "Premium Products" },
    { icon: UserGroupIcon, text: "Hygiene Assured" },
    { icon: ClockIcon, text: "Instant Booking" },
  ];

  return (
    <section
      className="relative w-full min-h-screen flex items-center"
      style={{ 
        backgroundImage: "url('/images/hero.jpeg')",
        backgroundPosition: "center center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed"
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full py-20 px-4 md:px-12 text-left text-white">
        
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
          Luxury Salon Services,<br />Right at Your Home
        </h1>

        {/* Subheading */}
        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 max-w-lg">
          Get pampered by certified beauticians with just one click. Experience premium beauty treatments in the comfort of your home.
        </p>

        {/* CTA Button */}
        <div className="flex justify-start mb-12">
          <button className="bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl border border-slate-700/50 backdrop-blur-sm">
            Book a Service
          </button>
        </div>



        {/* Features / Badges */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mt-8 justify-start">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-gradient-to-r from-amber-100 to-yellow-50 border border-amber-200/50 rounded-full shadow-sm hover:shadow-md transform hover:scale-105 transition-all duration-300 backdrop-blur-sm"
              >
                <Icon 
                  className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700" 
                />
                <span className="text-amber-900 font-medium text-xs sm:text-sm tracking-wide whitespace-nowrap">
                  {feature.text}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
