import React, { useState, useRef } from "react";
import { SpeakerWaveIcon, SpeakerXMarkIcon } from "@heroicons/react/24/solid";

export default function VideoTestimonials() {
  const videos = [
    { src: "/images/testimonial.mp4", name: "Anjali Sharma", location: "Chandigarh" },
    { src: "/images/testimonial.mp4", name: "Rohit Verma", location: "Delhi" },
    { src: "/images/testimonial.mp4", name: "Neha Kapoor", location: "Mumbai" },
    { src: "/images/testimonial.mp4", name: "Priya Singh", location: "Pune" },
  ];

  const videoRefs = useRef([]);
  const [mutedStates, setMutedStates] = useState(videos.map(() => true)); // All videos start muted

  const toggleMute = (index) => {
    const newMutedStates = [...mutedStates];
    newMutedStates[index] = !newMutedStates[index];
    setMutedStates(newMutedStates);
    
    if (videoRefs.current[index]) {
      videoRefs.current[index].muted = newMutedStates[index];
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-200 via-transparent to-stone-200"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-slate-700 via-gray-600 to-slate-800 bg-clip-text text-transparent tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Real stories from our satisfied customers who experienced our premium beauty services
          </p>
          <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-slate-400 to-gray-500 mx-auto rounded-full"></div>
        </div>

        {/* Static Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {videos.map((video, idx) => {
            const colors = {
              slate: {
                bg: "bg-gradient-to-br from-slate-50/90 via-gray-50/70 to-slate-100/80",
                border: "border-slate-200/50",
                shadow: "shadow-slate-200/30"
              },
              rose: {
                bg: "bg-gradient-to-br from-rose-50/90 via-pink-50/70 to-rose-100/80",
                border: "border-rose-200/50",
                shadow: "shadow-rose-200/30"
              },
              emerald: {
                bg: "bg-gradient-to-br from-emerald-50/90 via-teal-50/70 to-emerald-100/80",
                border: "border-emerald-200/50",
                shadow: "shadow-emerald-200/30"
              },
              indigo: {
                bg: "bg-gradient-to-br from-indigo-50/90 via-blue-50/70 to-indigo-100/80",
                border: "border-indigo-200/50",
                shadow: "shadow-indigo-200/30"
              }
            };
            
            const colorThemes = ['slate', 'rose', 'emerald', 'indigo'];
            const currentColors = colors[colorThemes[idx % 4]];
            
            return (
              <div 
                key={idx}
                className={`group relative overflow-hidden rounded-xl border backdrop-blur-sm transition-all duration-500 ease-out transform-gpu hover:scale-[1.02] hover:-translate-y-1 ${currentColors.bg} ${currentColors.border} ${currentColors.shadow} shadow-md hover:shadow-lg will-change-transform`}
                style={{
                  transitionDelay: `${idx * 150}ms`
                }}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <div className="relative z-10 p-3 lg:p-4">
                  {/* Video Container */}
                  <div className="relative rounded-lg overflow-hidden mb-3">
                    <video
                      ref={el => videoRefs.current[idx] = el}
                      className="w-full h-32 lg:h-40 object-cover"
                      src={video.src}
                      autoPlay
                      loop
                      muted={mutedStates[idx]}
                      playsInline
                      onLoadedData={() => {
                        if (videoRefs.current[idx]) {
                          videoRefs.current[idx].play().catch(e => {
                            console.log('Video autoplay failed:', e);
                          });
                        }
                      }}
                      onError={(e) => {
                        console.log(`Video ${idx + 1} failed to load:`, e);
                        // Optionally hide the video or show a placeholder
                      }}
                    />
                    
                    {/* Mute/Unmute Button */}
                    <button
                      onClick={() => toggleMute(idx)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-all duration-300 hover:scale-110"
                    >
                      {mutedStates[idx] ? (
                        <SpeakerXMarkIcon className="w-3 h-3 lg:w-4 lg:h-4" />
                      ) : (
                        <SpeakerWaveIcon className="w-3 h-3 lg:w-4 lg:h-4" />
                      )}
                    </button>
                  </div>
                  
                  {/* Client Info */}
                  <div className="text-center">
                    <h3 className="text-sm lg:text-base font-bold text-slate-800 mb-0.5 leading-tight">
                      {video.name}
                    </h3>
                    <p className="text-xs lg:text-sm text-slate-600">
                      {video.location}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
