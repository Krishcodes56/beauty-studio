import React, { useState, useEffect, useRef } from "react";
import { FaStar } from "react-icons/fa";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

export default function WrittenTestimonials() {
  const testimonials = [
    { name: "Priya Singh", text: "Highly recommend Saundarya Beauty Studio. Relaxing environment and excellent service from start to finish.", rating: 5 },
    { name: "Amit Kumar", text: "Highly recommend Saundarya Beauty Studio. Relaxing environment and excellent service from start to finish.", rating: 4 },
    { name: "Sonal Mehta", text: "Highly recommend Saundarya Beauty Studio. Relaxing environment and excellent service from start to finish.", rating: 5 },
    { name: "Rohit Verma", text: "Highly recommend Saundarya Beauty Studio. Relaxing environment and excellent service from start to finish.", rating: 4 },
    { name: "Neha Sharma", text: "Highly recommend Saundarya Beauty Studio. Relaxing environment and excellent service from start to finish.", rating: 5 },
    { name: "Ankit Singh", text: "Highly recommend Saundarya Beauty Studio. Relaxing environment and excellent service from start to finish.", rating: 5 },
    { name: "Kavita Rao", text: "Highly recommend Saundarya Beauty Studio. Relaxing environment and excellent service from start to finish.", rating: 4 },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const total = testimonials.length;

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % total);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  // Swipe gestures
  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) nextSlide();
    if (touchStart - touchEnd < -50) prevSlide();
  };

  // Determine card width based on screen size
  const getCardWidth = () => {
    if (window.innerWidth >= 1024) return 33.333; // 3 cards desktop
    if (window.innerWidth >= 768) return 50;      // 2 cards tablet
    return 100;                                   // 1 card mobile
  };

  const [cardWidth, setCardWidth] = useState(getCardWidth());

  useEffect(() => {
    const handleResize = () => setCardWidth(getCardWidth());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-200 via-transparent to-stone-200"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-slate-700 via-gray-600 to-slate-800 bg-clip-text text-transparent tracking-tight">
            Client Reviews
          </h2>
          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Hear what our valued clients say about their beauty transformation experiences
          </p>
          <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-slate-400 to-gray-500 mx-auto rounded-full"></div>
        </div>

        <div
          className="overflow-hidden relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${currentIndex * cardWidth}%)` }}
          >
            {[...testimonials, ...testimonials].map((testi, idx) => {
              const colors = {
                slate: {
                  bg: "bg-gradient-to-br from-slate-50/90 via-gray-50/70 to-slate-100/80",
                  border: "border-slate-200/50",
                  shadow: "shadow-slate-200/30",
                  textColor: "text-slate-800"
                },
                rose: {
                  bg: "bg-gradient-to-br from-rose-50/90 via-pink-50/70 to-rose-100/80",
                  border: "border-rose-200/50",
                  shadow: "shadow-rose-200/30",
                  textColor: "text-rose-800"
                },
                amber: {
                  bg: "bg-gradient-to-br from-amber-50/90 via-yellow-50/70 to-amber-100/80",
                  border: "border-amber-200/50",
                  shadow: "shadow-amber-200/30",
                  textColor: "text-amber-800"
                },
                indigo: {
                  bg: "bg-gradient-to-br from-indigo-50/90 via-blue-50/70 to-indigo-100/80",
                  border: "border-indigo-200/50",
                  shadow: "shadow-indigo-200/30",
                  textColor: "text-indigo-800"
                }
              };
              
              const colorThemes = ['slate', 'rose', 'amber', 'indigo'];
              const currentColors = colors[colorThemes[idx % 4]];
              
              return (
                <div key={idx} className="flex-shrink-0 px-3" style={{ width: `${cardWidth}%` }}>
                  <div className={`group relative overflow-hidden p-5 lg:p-6 rounded-xl border backdrop-blur-sm transition-all duration-500 ease-out transform-gpu hover:scale-[1.02] hover:-translate-y-1 ${currentColors.bg} ${currentColors.border} ${currentColors.shadow} shadow-md hover:shadow-lg will-change-transform h-full flex flex-col justify-between`}>
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    
                    <div className="relative z-10">
                      <h3 className={`font-bold mb-3 text-base lg:text-lg ${currentColors.textColor} leading-tight`}>{testi.name}</h3>
                      
                      <div className="flex justify-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`h-4 w-4 lg:h-5 lg:w-5 mx-0.5 transition-colors duration-300 ${
                              i < testi.rating 
                                ? "text-amber-400 group-hover:text-amber-500" 
                                : "text-slate-300 group-hover:text-slate-400"
                            }`}
                          />
                        ))}
                      </div>
                      
                      <p className="text-slate-600 group-hover:text-slate-700 text-center text-sm lg:text-base leading-relaxed transition-colors duration-300">{testi.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-slate-700 to-slate-800 text-white p-2 lg:p-3 rounded-full shadow-lg hover:from-slate-800 hover:to-slate-900 transition-all duration-300 hover:scale-110 z-10"
          >
            <ChevronLeftIcon className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-slate-700 to-slate-800 text-white p-2 lg:p-3 rounded-full shadow-lg hover:from-slate-800 hover:to-slate-900 transition-all duration-300 hover:scale-110 z-10"
          >
            <ChevronRightIcon className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
