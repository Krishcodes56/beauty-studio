import React, { useEffect, useState } from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false); // default hidden
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Check if preloader was already shown
    const isShown = localStorage.getItem("preloaderShown");
    if (!isShown) {
      setShow(true);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            // Start fade out animation
            setFadeOut(true);
            // Hide preloader after fade animation
            setTimeout(() => {
              setShow(false);
              localStorage.setItem("preloaderShown", "true");
            }, 500);
            return 100;
          }
          return prev + 1;
        });
      }, 30);

      return () => clearInterval(interval);
    }
  }, []);

  if (!show) return null;

  return (
    <div className={`fixed inset-0 z-[9999] transition-opacity duration-500 ${
      fadeOut ? 'opacity-0' : 'opacity-100'
    }`}>
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-200 via-transparent to-rose-200"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: '3s'
              }}
            >
              <SparklesIcon className="w-4 h-4 text-amber-300/30" />
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-4">
        
        {/* Logo Container */}
        <div className="mb-8 transform transition-all duration-700 ease-out" style={{
          transform: `scale(${0.8 + (progress / 100) * 0.2})`
        }}>
          {/* Logo Image with Elegant Frame */}
          <div className="relative group">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/30 to-rose-400/30 rounded-full blur-xl group-hover:blur-2xl transition-all duration-700 animate-pulse"></div>
            
            {/* Logo Container */}
            <div className="relative bg-white rounded-full p-6 shadow-2xl border border-slate-200/50 backdrop-blur-sm">
              <img 
                src="/images/logo.png" 
                alt="Saundarya Beauty Studio" 
                className="w-20 h-20 lg:w-24 lg:h-24 object-contain filter drop-shadow-lg"
              />
              
              {/* Rotating Border */}
              <div className="absolute inset-0 rounded-full border-2 border-gradient-to-r from-amber-400 to-rose-400 animate-spin" style={{
                animation: 'spin 8s linear infinite'
              }}></div>
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 bg-gradient-to-r from-slate-800 via-gray-700 to-slate-900 bg-clip-text text-transparent tracking-tight">
            Saundarya Beauty Studio
          </h1>
          <p className="text-slate-600 text-sm lg:text-base font-medium">
            Premium Beauty Services at Your Doorstep
          </p>
          <div className="mt-3 w-16 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto rounded-full"></div>
        </div>

        {/* Progress Section */}
        <div className="w-full max-w-sm">
          {/* Progress Bar Container */}
          <div className="relative mb-4">
            <div className="w-full h-2 bg-gradient-to-r from-slate-200 to-gray-200 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-2 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full transition-all duration-300 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse"></div>
              </div>
            </div>
            
            {/* Progress Text */}
            <div className="flex justify-between items-center mt-2">
              <span className="text-slate-500 text-xs font-medium">Loading...</span>
              <span className="text-amber-600 text-sm font-bold">{progress}%</span>
            </div>
          </div>
          
          {/* Loading Steps */}
          <div className="text-center">
            <p className="text-slate-400 text-xs animate-pulse">
              {progress < 25 && "Initializing beauty services..."}
              {progress >= 25 && progress < 50 && "Loading premium treatments..."}
              {progress >= 50 && progress < 75 && "Preparing your experience..."}
              {progress >= 75 && progress < 100 && "Almost ready..."}
              {progress >= 100 && "Welcome to Saundarya!"}
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 animate-bounce"
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: '1.5s'
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
