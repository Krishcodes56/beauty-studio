import React from "react";
import { 
  HomeIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ShieldCheckIcon,
  BeakerIcon,
  UsersIcon
} from "@heroicons/react/24/outline";

export default function About() {
  const features = [
    {
      icon: HomeIcon,
      title: "Salon-Quality at Home",
      description: "Enjoy premium beauty services in the comfort of your home without compromising on quality.",
      gradient: "from-amber-400 to-orange-500",
      bgGradient: "from-amber-50 to-orange-50"
    },
    {
      icon: CurrencyDollarIcon,
      title: "Affordable Luxury Packages",
      description: "Get the best deals on makeup, facials, waxing, and more at unbeatable prices.",
      gradient: "from-emerald-400 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50"
    },
    {
      icon: ClockIcon,
      title: "Punctual & Professional Team",
      description: "Our experts value your time and deliver services with punctuality and professionalism.",
      gradient: "from-blue-400 to-indigo-500",
      bgGradient: "from-blue-50 to-indigo-50"
    },
    {
      icon: ShieldCheckIcon,
      title: "Genuine & Sealed Products",
      description: "We use only genuine, sealed products to ensure safe and high-quality salon care at home.",
      gradient: "from-purple-400 to-violet-500",
      bgGradient: "from-purple-50 to-violet-50"
    },
    {
      icon: BeakerIcon,
      title: "Hygiene & Safety First",
      description: "We follow strict hygiene protocols with sanitized tools, gloves, and masks for every service.",
      gradient: "from-rose-400 to-pink-500",
      bgGradient: "from-rose-50 to-pink-50"
    },
    {
      icon: UsersIcon,
      title: "Trusted by 20,000+ Happy Clients",
      description: "Thousands of satisfied customers across Varanasi trust our consistent service and care.",
      gradient: "from-cyan-400 to-sky-500",
      bgGradient: "from-cyan-50 to-sky-50"
    }
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-200 via-transparent to-stone-200"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-block">
            <span className="bg-gradient-to-r from-amber-500 to-rose-500 text-white px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide mb-4 inline-block">
              Discover
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-slate-800 via-gray-700 to-slate-900 bg-clip-text text-transparent">
              Why Choose
            </span>
            <br />
            <span className="bg-gradient-to-r from-amber-600 via-rose-500 to-amber-700 bg-clip-text text-transparent">
              Saundarya Beauty Studio?
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Side - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative group">
              {/* Background decoration */}
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/20 to-rose-400/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-700"></div>
              
              {/* Image container */}
              <div className="relative bg-white rounded-2xl p-6 shadow-2xl border border-slate-200/50 backdrop-blur-sm transform transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2">
                <img 
                  src="/images/ladies-cartoon.jpg" 
                  alt="Professional Beauty Expert" 
                  className="w-full h-auto rounded-xl shadow-lg"
                />
                
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-amber-500 to-rose-500 text-white px-4 py-2 rounded-full shadow-lg transform rotate-12 group-hover:rotate-6 transition-transform duration-500">
                  <span className="font-bold text-sm">Professional</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Features */}
          <div className="order-1 lg:order-2 space-y-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx}
                  className={`group relative overflow-hidden bg-gradient-to-br ${feature.bgGradient} border border-white/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 backdrop-blur-sm`}
                  style={{
                    transitionDelay: `${idx * 100}ms`
                  }}
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  <div className="relative z-10 flex items-start gap-4">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-lg lg:text-xl font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-sm lg:text-base group-hover:text-slate-700 transition-colors duration-300">
                        {feature.description}
                      </p>
                    </div>
                    
                    {/* Arrow indicator */}
                    <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-16 lg:mt-20 text-center">
          <div className="bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200/50 rounded-2xl p-8 lg:p-12 shadow-xl backdrop-blur-sm">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4 bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent">
              Ready to Experience the Difference?
            </h3>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied customers who trust Saundarya Beauty Studio for their beauty needs.
            </p>
            <button className="bg-gradient-to-r from-amber-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 hover:from-amber-600 hover:to-rose-600">
              Book Your Service Now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}