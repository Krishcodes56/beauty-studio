import React from "react";
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon,
  HomeIcon,
  SparklesIcon,
  ChatBubbleBottomCenterTextIcon,
  UserGroupIcon
} from "@heroicons/react/24/outline";
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home", icon: HomeIcon },
    { name: "Services", href: "#services", icon: SparklesIcon },
    { name: "Testimonials", href: "#testimonials", icon: ChatBubbleBottomCenterTextIcon },
    { name: "About Us", href: "#about", icon: UserGroupIcon }
  ];

  const contactInfo = [
    { 
      icon: MapPinIcon, 
      text: "Varanasi, Uttar Pradesh", 
      subtext: "Multiple locations available" 
    },
    { 
      icon: PhoneIcon, 
      text: "+91 98765 43210", 
      subtext: "Available 9 AM - 9 PM" 
    },
    { 
      icon: EnvelopeIcon, 
      text: "info@saundaryastudio.com", 
      subtext: "Quick response guaranteed" 
    }
  ];

  const services = [
    "Women's Salon & Spa",
    "Men's Salon", 
    "Skincare Treatments",
    "Hair Treatments",
    "Nail Art",
    "Mehendi"
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-400/10 via-transparent to-rose-400/10"></div>
      </div>
      
      {/* Main Footer Content */}
      <div className="relative z-10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-2xl lg:text-3xl font-bold mb-3 bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">
                  Saundarya Beauty Studio
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full mb-4"></div>
                <p className="text-slate-300 leading-relaxed text-sm lg:text-base">
                  Premium beauty services delivered to your doorstep. Experience salon-quality treatments in the comfort of your home with our certified professionals.
                </p>
              </div>
              
              {/* Social Media */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-slate-200">Follow Us</h4>
                <div className="flex space-x-3">
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    <FaFacebookF size={16} className="text-white" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full bg-gradient-to-r from-pink-600 to-purple-700 flex items-center justify-center hover:from-pink-700 hover:to-purple-800 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    <FaInstagram size={16} className="text-white" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    <FaYoutube size={16} className="text-white" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-400/20 to-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full bg-gradient-to-r from-green-600 to-green-700 flex items-center justify-center hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    <FaWhatsapp size={16} className="text-white" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400/20 to-green-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-slate-200">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, idx) => {
                  const Icon = link.icon;
                  return (
                    <li key={idx}>
                      <a 
                        href={link.href} 
                        className="group flex items-center gap-3 text-slate-300 hover:text-amber-400 transition-all duration-300 transform hover:translate-x-2"
                      >
                        <Icon className="w-4 h-4 text-amber-400 group-hover:text-amber-300 transition-colors duration-300" />
                        <span className="text-sm lg:text-base">{link.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-slate-200">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, idx) => (
                  <li key={idx}>
                    <div className="group flex items-center gap-3 text-slate-300 hover:text-rose-400 transition-all duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 group-hover:scale-150 transition-transform duration-300"></div>
                      <span className="text-sm lg:text-base">{service}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-slate-200">Contact Info</h4>
              <div className="space-y-4">
                {contactInfo.map((contact, idx) => {
                  const Icon = contact.icon;
                  return (
                    <div key={idx} className="group flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-r from-amber-500/20 to-rose-500/20 flex items-center justify-center group-hover:from-amber-500/30 group-hover:to-rose-500/30 transition-all duration-300">
                        <Icon className="w-4 h-4 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-slate-200 font-medium text-sm lg:text-base group-hover:text-white transition-colors duration-300">
                          {contact.text}
                        </p>
                        <p className="text-slate-400 text-xs lg:text-sm">
                          {contact.subtext}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400"></div>
              <p className="text-slate-400 text-sm">
                © 2025 Saundarya Beauty Studio. All rights reserved.
              </p>
            </div>
            <div className="flex items-center gap-6 text-xs text-slate-400">
              <a href="#privacy" className="hover:text-amber-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#terms" className="hover:text-amber-400 transition-colors duration-300">Terms of Service</a>
              <a href="#careers" className="hover:text-amber-400 transition-colors duration-300">Careers</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
