import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  XMarkIcon,
  ArrowRightIcon
} from "@heroicons/react/24/solid";
import AuthPopup from "./AuthPopup";

export default function Services({ user, setUser }) {
  const navigate = useNavigate();

  const categories = [
    { name: "Women's Salon & Spa", description: "Hair, facial, massage & more", iconImage: "/images/icons/womens-salon.jpg" },
    { name: "Men's Salon & Massage", description: "Haircut, beard styling, massage", iconImage: "/images/icons/mens-salon.jpg" },
    { name: "Skincare & Facial", description: "Deep cleansing, anti-aging treatments", iconImage: "/images/icons/skincare.jpg" },
    { name: "Hair Treatments", description: "Hair spa, keratin, coloring", iconImage: "/images/icons/hair-treatment.jpg" },
    { name: "Nail Art", description: "Manicure, pedicure, nail extensions", iconImage: "/images/icons/nail-art.jpg" },
    { name: "Bridal Makeup", description: "Complete bridal packages", iconImage: "/images/icons/bridalmakeup.jpg" },
    { name: "Eyebrow & Lashes", description: "Threading, tinting, lash extensions", iconImage: "/images/icons/eyebrow-lashes.jpg" },
    { name: "Mehendi", description: "Traditional henna art & designs", iconImage: "/images/icons/mehendi.jpg" },
  ];

  const optionImages = [
    { title: "Luxe", src: "/images/luxe.jpg", tag: "Luxury" },
    { title: "Elite", src: "/images/elite.jpg", tag: "Premium" },
  ];

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isAuthOpen, setAuthOpen] = useState(false);
  const [pendingCategory, setPendingCategory] = useState(null);

  const handleCategoryClick = (service) => {
    if (!user) {
      setPendingCategory(service);
      setAuthOpen(true);
      return;
    }
    setSelectedCategory(service);
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setAuthOpen(false);
    if (pendingCategory) {
      setSelectedCategory(pendingCategory);
      setPendingCategory(null);
    }
  };

  const handleOptionClick = (categoryName, optionTitle) => {
    const slug = `${categoryName}-${optionTitle}`.toLowerCase().replace(/\s+/g, "-");
    navigate(`/service/${slug}`);
  };

  // Service-specific color schemes with vintage aesthetic
  const getServiceColors = (serviceName) => {
    const serviceColorMap = {
      "Women's Salon & Spa": {
        bg: "bg-gradient-to-br from-rose-100/80 via-pink-50/60 to-rose-200/70",
        border: "border-rose-200/60",
        hoverBg: "hover:from-rose-200/90 hover:via-pink-100/70 hover:to-rose-300/80",
        iconBg: "bg-gradient-to-br from-rose-500 to-pink-600",
        iconShadow: "shadow-rose-300/40",
        textColor: "text-rose-800",
        textHover: "group-hover:text-rose-900",
        accent: "rose-400",
        glow: "group-hover:shadow-rose-200/50"
      },
      "Men's Salon & Massage": {
        bg: "bg-gradient-to-br from-slate-100/80 via-gray-50/60 to-slate-200/70",
        border: "border-slate-300/60",
        hoverBg: "hover:from-slate-200/90 hover:via-gray-100/70 hover:to-slate-300/80",
        iconBg: "bg-gradient-to-br from-slate-700 to-gray-800",
        iconShadow: "shadow-slate-300/40",
        textColor: "text-slate-800",
        textHover: "group-hover:text-slate-900",
        accent: "slate-500",
        glow: "group-hover:shadow-slate-200/50"
      },
      "Skincare & Facial": {
        bg: "bg-gradient-to-br from-emerald-100/80 via-teal-50/60 to-emerald-200/70",
        border: "border-emerald-200/60",
        hoverBg: "hover:from-emerald-200/90 hover:via-teal-100/70 hover:to-emerald-300/80",
        iconBg: "bg-gradient-to-br from-emerald-500 to-teal-600",
        iconShadow: "shadow-emerald-300/40",
        textColor: "text-emerald-800",
        textHover: "group-hover:text-emerald-900",
        accent: "emerald-400",
        glow: "group-hover:shadow-emerald-200/50"
      },
      "Hair Treatments": {
        bg: "bg-gradient-to-br from-amber-100/80 via-yellow-50/60 to-amber-200/70",
        border: "border-amber-200/60",
        hoverBg: "hover:from-amber-200/90 hover:via-yellow-100/70 hover:to-amber-300/80",
        iconBg: "bg-gradient-to-br from-amber-500 to-yellow-600",
        iconShadow: "shadow-amber-300/40",
        textColor: "text-amber-800",
        textHover: "group-hover:text-amber-900",
        accent: "amber-400",
        glow: "group-hover:shadow-amber-200/50"
      },
      "Nail Art": {
        bg: "bg-gradient-to-br from-fuchsia-100/80 via-purple-50/60 to-fuchsia-200/70",
        border: "border-fuchsia-200/60",
        hoverBg: "hover:from-fuchsia-200/90 hover:via-purple-100/70 hover:to-fuchsia-300/80",
        iconBg: "bg-gradient-to-br from-fuchsia-500 to-purple-600",
        iconShadow: "shadow-fuchsia-300/40",
        textColor: "text-fuchsia-800",
        textHover: "group-hover:text-fuchsia-900",
        accent: "fuchsia-400",
        glow: "group-hover:shadow-fuchsia-200/50"
      },
      "Bridal Makeup": {
        bg: "bg-gradient-to-br from-pink-100/80 via-rose-50/60 to-pink-200/70",
        border: "border-pink-200/60",
        hoverBg: "hover:from-pink-200/90 hover:via-rose-100/70 hover:to-pink-300/80",
        iconBg: "bg-gradient-to-br from-pink-500 to-rose-600",
        iconShadow: "shadow-pink-300/40",
        textColor: "text-pink-800",
        textHover: "group-hover:text-pink-900",
        accent: "pink-400",
        glow: "group-hover:shadow-pink-200/50"
      },
      "Eyebrow & Lashes": {
        bg: "bg-gradient-to-br from-indigo-100/80 via-blue-50/60 to-indigo-200/70",
        border: "border-indigo-200/60",
        hoverBg: "hover:from-indigo-200/90 hover:via-blue-100/70 hover:to-indigo-300/80",
        iconBg: "bg-gradient-to-br from-indigo-500 to-blue-600",
        iconShadow: "shadow-indigo-300/40",
        textColor: "text-indigo-800",
        textHover: "group-hover:text-indigo-900",
        accent: "indigo-400",
        glow: "group-hover:shadow-indigo-200/50"
      },
      "Mehendi": {
        bg: "bg-gradient-to-br from-cyan-100/80 via-sky-50/60 to-cyan-200/70",
        border: "border-cyan-200/60",
        hoverBg: "hover:from-cyan-200/90 hover:via-sky-100/70 hover:to-cyan-300/80",
        iconBg: "bg-gradient-to-br from-cyan-500 to-sky-600",
        iconShadow: "shadow-cyan-300/40",
        textColor: "text-cyan-800",
        textHover: "group-hover:text-cyan-900",
        accent: "cyan-400",
        glow: "group-hover:shadow-cyan-200/50"
      }
    };
    return serviceColorMap[serviceName] || serviceColorMap["Women's Salon & Spa"];
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-200 via-transparent to-stone-200"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-700 via-stone-600 to-slate-800 bg-clip-text text-transparent tracking-tight">
            Our Services
          </h2>
          <p className="text-slate-600 text-xl max-w-2xl mx-auto leading-relaxed">
            Professional beauty services crafted with precision and care
          </p>
          <div className="mt-8 w-24 h-1 bg-gradient-to-r from-slate-400 to-stone-500 mx-auto rounded-full"></div>
        </div>

        {/* Services Grid - Enhanced Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 auto-rows-fr">
          {categories.map((service, idx) => {
            const colors = getServiceColors(service.name);
            
            return (
              <div
                key={idx}
                onClick={() => handleCategoryClick(service)}
                className={`group relative overflow-hidden rounded-3xl border-2 backdrop-blur-sm transition-all duration-700 ease-out cursor-pointer transform-gpu
                  ${!user 
                    ? "opacity-40 cursor-not-allowed scale-95" 
                    : "hover:scale-[1.02] hover:-translate-y-2 hover:rotate-1"}
                  ${colors.bg} ${colors.border} ${colors.hoverBg} ${colors.glow}
                  shadow-xl hover:shadow-2xl will-change-transform`}
                style={{
                  transitionDelay: `${idx * 100}ms`
                }}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Card Content */}
                <div className="relative z-10 p-6 lg:p-8 h-full flex flex-col justify-between min-h-[300px]">
                  {/* Icon Section */}
                  <div className="flex justify-center mb-6">
                    <div className="relative p-3 lg:p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-500 group-hover:scale-110 shadow-md hover:shadow-lg">
                      <img 
                        src={service.iconImage} 
                        alt={service.name}
                        className="w-12 h-12 lg:w-14 lg:h-14 object-contain rounded-xl"
                        onError={(e) => {
                          console.log(`Failed to load image: ${service.iconImage}`);
                          e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                          e.target.style.border = '2px dashed rgba(255,255,255,0.4)';
                        }}
                        onLoad={(e) => {
                          console.log(`Successfully loaded: ${service.iconImage}`);
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Text Content */}
                  <div className="text-center flex-1 flex flex-col justify-center">
                    <h3 className={`text-xl lg:text-2xl font-bold mb-3 transition-all duration-300 ${colors.textColor} ${colors.textHover} leading-tight`}>
                      {service.name}
                    </h3>
                    <p className="text-slate-600 group-hover:text-slate-700 transition-colors duration-300 text-sm lg:text-base leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  
                  {/* Action Indicator */}
                  <div className="flex justify-center mt-6">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                      <div className={`bg-gradient-to-r from-slate-700 to-slate-800 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}>
                        <span className="flex items-center gap-2">
                          Select Service
                          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-3xl transition-all duration-500 group-hover:w-24 group-hover:h-24 opacity-50 group-hover:opacity-80"></div>
                
                {/* Additional decorative elements */}
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-3xl transition-all duration-500 group-hover:w-20 group-hover:h-20"></div>
              </div>
            );
          })}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-500 text-lg mb-6">Can't find what you're looking for?</p>
          <button className="bg-gradient-to-r from-slate-700 to-slate-800 text-white px-8 py-3 rounded-full font-medium hover:from-slate-800 hover:to-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Contact Us
          </button>
        </div>
      </div>

      {/* Service Options Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 animate-in fade-in duration-300">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 w-96 relative border border-white/20 animate-in slide-in-from-bottom-4 duration-500">
            <button
              onClick={() => setSelectedCategory(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gradient-to-r from-slate-700 to-slate-800 text-white hover:from-slate-800 hover:to-slate-900 transition-all duration-300 hover:scale-110 hover:rotate-90 shadow-lg"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>

            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-slate-700 via-stone-600 to-slate-800 bg-clip-text text-transparent text-center">
              {selectedCategory.name}
            </h2>
            <p className="text-slate-600 mb-8 text-center text-lg">
              Select your preferred service type
            </p>

            <div className="space-y-6">
              {optionImages.map((option, idx) => {
                const isFirst = idx === 0;
                const cardClasses = isFirst 
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 hover:from-blue-100 hover:to-purple-100 hover:border-blue-300"
                  : "bg-gradient-to-r from-pink-50 to-violet-50 border-pink-200 hover:from-pink-100 hover:to-violet-100 hover:border-pink-300";
                
                const titleClasses = isFirst
                  ? "text-blue-800 group-hover:text-blue-900"
                  : "text-pink-800 group-hover:text-pink-900";
                
                const tagClasses = isFirst
                  ? "text-purple-600 group-hover:text-purple-700"
                  : "text-violet-600 group-hover:text-violet-700";
                
                const buttonClasses = isFirst
                  ? "bg-blue-500 group-hover:bg-blue-600"
                  : "bg-pink-500 group-hover:bg-pink-600";
                
                return (
                  <div
                    key={idx}
                    onClick={() => handleOptionClick(selectedCategory.name, option.title)}
                    className={`group flex items-center rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:scale-105 border-2 ${cardClasses}`}
                  >
                    <div className="relative overflow-hidden">
                      <img src={option.src} alt={option.title} className="w-28 h-28 object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 group-hover:to-white/40 transition-all duration-500"></div>
                    </div>
                    <div className="flex-1 flex justify-between items-center px-6">
                      <div>
                        <h3 className={`text-xl font-bold transition-all duration-300 group-hover:scale-105 ${titleClasses}`}>
                          {option.title}
                        </h3>
                        <span className={`text-sm font-semibold ${tagClasses}`}>
                          {option.tag}
                        </span>
                      </div>
                      <div className={`p-3 rounded-full transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 ${buttonClasses}`}>
                        <ArrowRightIcon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Auth Popup */}
      {isAuthOpen && <AuthPopup close={() => setAuthOpen(false)} onLoginSuccess={handleLoginSuccess} />}
    </section>
  );
}