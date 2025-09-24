import React, { useState } from "react";
import { MapPinIcon, ShoppingBagIcon, ClockIcon, SparklesIcon } from "@heroicons/react/24/outline";

export default function HowItWorks() {
  const [hoveredStep, setHoveredStep] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const steps = [
    {
      id: 1,
      icon: MapPinIcon,
      title: "Select Location",
      shortDesc: "Choose your area",
      detailedDesc: "Visit our website, select your location, and explore our service categories. We serve multiple areas with certified professionals.",
      features: ["Multiple service areas", "Easy location selection", "Service availability check"]
    },
    {
      id: 2,
      icon: ShoppingBagIcon,
      title: "Choose Services",
      shortDesc: "Pick your treatments",
      detailedDesc: "Browse through our comprehensive range of beauty services including salon treatments, skincare, hair care, and spa services.",
      features: ["Wide service range", "Package combinations", "Expert recommendations"]
    },
    {
      id: 3,
      icon: ClockIcon,
      title: "Pick Slot & Relax",
      shortDesc: "Book your time",
      detailedDesc: "Choose your preferred date and time slot from our flexible scheduling system with instant confirmation.",
      features: ["Flexible timing", "Instant confirmation", "Reminder notifications"]
    },
    {
      id: 4,
      icon: SparklesIcon,
      title: "Enjoy Services",
      shortDesc: "Get pampered",
      detailedDesc: "Sit back and relax while our certified beauty experts provide premium treatments using high-quality products.",
      features: ["Certified professionals", "Premium products", "Satisfaction guaranteed"]
    },
  ];

  const handleMouseEnter = (step, event) => {
    setHoveredStep(step);
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event) => {
    if (hoveredStep) {
      setMousePosition({ x: event.clientX, y: event.clientY });
    }
  };

  const handleMouseLeave = () => {
    setHoveredStep(null);
  };

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get started with our simple 4-step process to book your perfect beauty experience
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Interactive Steps Timeline */}
        <div className="relative">
          {/* Arrow Connections */}
          <div className="absolute top-20 left-0 right-0 hidden lg:flex items-center justify-between px-10 xl:px-16">
            {/* Arrow between Step 1 and 2 */}
            <div className="flex-1 flex items-center justify-center">
              <div className="flex items-center gap-1">
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            
            {/* Arrow between Step 2 and 3 */}
            <div className="flex-1 flex items-center justify-center">
              <div className="flex items-center gap-1">
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            
            {/* Arrow between Step 3 and 4 */}
            <div className="flex-1 flex items-center justify-center">
              <div className="flex items-center gap-1">
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400"></div>
                <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="relative flex flex-col items-center">
                  {/* Step Circle */}
                  <div 
                    className="relative z-10 w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 border-4 border-white shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-110 hover:shadow-xl group"
                    onMouseEnter={(e) => handleMouseEnter(step, e)}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon className="w-6 h-6 lg:w-8 lg:h-8 text-amber-700 group-hover:text-amber-800 transition-colors duration-300" />
                    </div>
                    
                    {/* Step Number */}
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{step.id}</span>
                    </div>
                    
                    {/* Hover Ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                  </div>

                  {/* Step Content */}
                  <div className="mt-6 text-center max-w-xs">
                    <h3 className="text-lg lg:text-xl font-semibold text-slate-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.shortDesc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hover Tooltip */}
      {hoveredStep && (
        <div 
          className="fixed z-50 pointer-events-none transform -translate-x-1/2 -translate-y-full"
          style={{
            left: mousePosition.x,
            top: mousePosition.y - 20,
          }}
        >
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 p-4 max-w-xs animate-in fade-in zoom-in duration-200">
            {/* Tooltip Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 flex items-center justify-center">
                <hoveredStep.icon className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <span className="bg-gradient-to-r from-amber-500 to-rose-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                  Step {hoveredStep.id}
                </span>
                <h4 className="font-semibold text-slate-800 text-sm mt-1">
                  {hoveredStep.title}
                </h4>
              </div>
            </div>
            
            {/* Tooltip Content */}
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              {hoveredStep.detailedDesc}
            </p>
            
            {/* Features List */}
            <ul className="space-y-1">
              {hoveredStep.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500"></div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            {/* Tooltip Arrow */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
              <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-white"></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
