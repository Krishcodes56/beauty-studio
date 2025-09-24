import React, { useState, useEffect } from "react";
import { SparklesIcon, GiftIcon, HeartIcon, StarIcon } from "@heroicons/react/24/solid";

export default function TopTicker() {
  const offers = [
    { 
      text: "Flat 25% off on all Luxury services!", 
      icon: SparklesIcon, 
      gradient: "from-blue-500 to-purple-500",
      bgGradient: "from-blue-50 to-purple-50"
    },
    { 
      text: "Book your first appointment and get a free facial!", 
      icon: GiftIcon, 
      gradient: "from-pink-500 to-violet-500",
      bgGradient: "from-pink-50 to-violet-50"
    },
    { 
      text: "Refer a friend & earn ₹500 credit instantly!", 
      icon: HeartIcon, 
      gradient: "from-purple-500 to-blue-500",
      bgGradient: "from-purple-50 to-blue-50"
    },
    { 
      text: "Weekend special: Buy 1 Get 1 on all nail services!", 
      icon: StarIcon, 
      gradient: "from-violet-500 to-pink-500",
      bgGradient: "from-violet-50 to-pink-50"
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % offers.length);
        setIsAnimating(false);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, [offers.length]);

  const currentOffer = offers[currentIndex];
  const CurrentIcon = currentOffer.icon;

  return (
    <div className={`relative overflow-hidden py-2 bg-gradient-to-r ${currentOffer.bgGradient} transition-all duration-700 ease-in-out`}>
      {/* Simplified background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className={`flex items-center justify-center transition-all duration-500 ease-in-out transform ${
          isAnimating ? 'scale-95 opacity-70' : 'scale-100 opacity-100'
        }`}>
          {/* Compact icon */}
          <div className={`mr-2 p-1 rounded-full bg-gradient-to-r ${currentOffer.gradient} shadow-sm transition-all duration-500`}>
            <CurrentIcon className="w-3 h-3 text-white" />
          </div>
          
          {/* Offer text */}
          <span className={`text-xs md:text-sm font-medium bg-gradient-to-r ${currentOffer.gradient} bg-clip-text text-transparent transition-all duration-500`}>
            {currentOffer.text}
          </span>
          
          {/* Minimal decorative elements */}
          <div className="ml-2 flex space-x-1">
            <div className={`w-1 h-1 rounded-full bg-gradient-to-r ${currentOffer.gradient} animate-pulse`}></div>
            <div className={`w-1 h-1 rounded-full bg-gradient-to-r ${currentOffer.gradient} animate-pulse`} style={{ animationDelay: '0.3s' }}></div>
            <div className={`w-1 h-1 rounded-full bg-gradient-to-r ${currentOffer.gradient} animate-pulse`} style={{ animationDelay: '0.6s' }}></div>
          </div>
        </div>
        
        {/* Compact progress indicator */}
        <div className="flex justify-center mt-1 space-x-1">
          {offers.map((_, index) => (
            <div
              key={index}
              className={`w-1.5 h-0.5 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? `bg-gradient-to-r ${currentOffer.gradient}` 
                  : 'bg-white/30'
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}