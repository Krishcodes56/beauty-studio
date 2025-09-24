import React from "react";

export default function Banners() {
  // Single horizontal banner with elegant vintage theme
  const banner = {
    img: "/images/banner.jpg",
    alt: "Beauty Studio Special Offers",
    title: "Transform Your Beauty Experience",
    subtitle: "Discover Premium Services with Exclusive Offers",
    cta: "Book Your Appointment"
  };

  return (
    <section className="py-8 lg:py-12 bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-800 mb-2">
            Special Offers
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-amber-400 mx-auto rounded-full"></div>
        </div>

        {/* Horizontal Banner */}
        <div className="relative group overflow-hidden rounded-2xl shadow-xl bg-white backdrop-blur-sm border border-slate-200/50">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-pulse"></div>
          </div>
          
          {/* Banner Container with Hover Effect */}
          <div className="relative transform transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:-translate-y-2 group-hover:shadow-2xl">
            {/* Image Container */}
            <div className="relative h-48 sm:h-64 lg:h-80 xl:h-96 overflow-hidden">
              <img
                src={banner.img}
                alt={banner.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Elegant Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-slate-800/40 to-transparent"></div>
              
              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-center justify-start">
                <div className="p-6 sm:p-8 lg:p-12 xl:p-16 max-w-2xl">
                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 lg:mb-4 leading-tight transform transition-all duration-500 group-hover:translate-x-2">
                    {banner.title}
                  </h3>
                  
                  {/* Subtitle */}
                  <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-slate-200 mb-4 lg:mb-6 leading-relaxed transform transition-all duration-500 delay-100 group-hover:translate-x-2">
                    {banner.subtitle}
                  </p>
                  
                  {/* CTA Button */}
                  <button className="inline-flex items-center px-6 py-3 lg:px-8 lg:py-4 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 hover:from-rose-600 hover:to-amber-600 group-hover:translate-x-2 delay-200">
                    <span className="text-sm lg:text-base">{banner.cta}</span>
                    <svg className="ml-2 w-4 h-4 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 lg:top-8 lg:right-8">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm border border-white/30 flex items-center justify-center transform transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-gradient-to-br from-rose-400 to-amber-400 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Accent Line */}
        <div className="mt-8 lg:mt-12 flex justify-center">
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
