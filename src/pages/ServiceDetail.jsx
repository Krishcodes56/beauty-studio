import React from "react";
import { useParams, useNavigate } from "react-router-dom";

// Dummy data for all categories + options
const serviceData = {
  "womens-salon-&-spa-luxe": {
    title: "Women's Salon & Spa - Luxe",
    description: "Premium hair, facial, and massage services for ultimate relaxation.",
    features: ["Haircut & Styling", "Facial Treatments", "Aromatherapy Massage", "Spa Packages"],
    images: ["/images/luxe1.jpg", "/images/luxe2.jpg", "/images/luxe3.jpg"],
  },
  "womens-salon-&-spa-elite": {
    title: "Women's Salon & Spa - Elite",
    description: "Exclusive treatments for luxurious experience.",
    features: ["Keratin Hair Treatment", "Anti-aging Facial", "Hot Stone Massage", "Premium Spa Access"],
    images: ["/images/elite1.jpg", "/images/elite2.jpg", "/images/elite3.jpg"],
  },
  "mens-salon-&-massage-luxe": {
    title: "Men's Salon & Massage - Luxe",
    description: "Haircuts, beard styling, and massages designed for men.",
    features: ["Haircut", "Beard Styling", "Shoulder Massage", "Hair Spa"],
    images: ["/images/mens-luxe1.jpg", "/images/mens-luxe2.jpg"],
  },
  "mens-salon-&-massage-elite": {
    title: "Men's Salon & Massage - Elite",
    description: "Elite grooming and massage services.",
    features: ["Premium Haircut", "Hot Towel Shave", "Deep Tissue Massage"],
    images: ["/images/mens-elite1.jpg", "/images/mens-elite2.jpg"],
  },
  "skincare-&-facial-luxe": {
    title: "Skincare & Facial - Luxe",
    description: "Gentle facial treatments and skincare routines for glowing skin.",
    features: ["Cleansing Facial", "Hydration Therapy", "Face Massage", "Mask Treatment"],
    images: ["/images/skincare-luxe1.jpg", "/images/skincare-luxe2.jpg"],
  },
  "skincare-&-facial-elite": {
    title: "Skincare & Facial - Elite",
    description: "Advanced skincare treatments for rejuvenation.",
    features: ["Anti-aging Facial", "Vitamin C Therapy", "Microdermabrasion", "Facial Massage"],
    images: ["/images/skincare-elite1.jpg", "/images/skincare-elite2.jpg"],
  },
  "hair-treatments-luxe": {
    title: "Hair Treatments - Luxe",
    description: "Basic hair spa, keratin, and coloring services.",
    features: ["Hair Spa", "Keratin Treatment", "Hair Coloring"],
    images: ["/images/hair-luxe1.jpg", "/images/hair-luxe2.jpg"],
  },
  "hair-treatments-elite": {
    title: "Hair Treatments - Elite",
    description: "Premium hair care and styling solutions.",
    features: ["Luxury Hair Spa", "Advanced Keratin Treatment", "Highlights & Balayage"],
    images: ["/images/hair-elite1.jpg", "/images/hair-elite2.jpg"],
  },
  "nail-art-luxe": {
    title: "Nail Art - Luxe",
    description: "Manicure, pedicure, and basic nail extensions.",
    features: ["Classic Manicure", "Pedicure", "Nail Art Designs"],
    images: ["/images/nail-luxe1.jpg", "/images/nail-luxe2.jpg"],
  },
  "nail-art-elite": {
    title: "Nail Art - Elite",
    description: "Premium nail treatments and creative designs.",
    features: ["Gel Manicure", "3D Nail Art", "Luxury Pedicure"],
    images: ["/images/nail-elite1.jpg", "/images/nail-elite2.jpg"],
  },
  "bridal-makeup-luxe": {
    title: "Bridal Makeup - Luxe",
    description: "Basic bridal makeup packages.",
    features: ["Pre-wedding Makeup", "Trial Makeup", "Bridal Hair Styling"],
    images: ["/images/bridal-luxe1.jpg", "/images/bridal-luxe2.jpg"],
  },
  "bridal-makeup-elite": {
    title: "Bridal Makeup - Elite",
    description: "Premium bridal makeup services with full customization.",
    features: ["Luxury Bridal Makeup", "Professional Hairstyling", "Advanced Skincare Prep"],
    images: ["/images/bridal-elite1.jpg", "/images/bridal-elite2.jpg"],
  },
};

export default function ServiceDetail() {
  const { serviceName } = useParams();
  const navigate = useNavigate();

  const service = serviceData[serviceName];

  if (!service) {
    return <div className="text-center mt-10 text-red-600 text-xl">Service not found!</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 mt-10">
      <h1 className="text-3xl md:text-4xl font-bold text-[#4B382A] mb-4 text-center">{service.title}</h1>
      <p className="text-[#6E5140] text-center mb-8">{service.description}</p>

      {/* Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {service.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`${service.title}-${idx}`}
            className="w-full h-60 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
          />
        ))}
      </div>

      {/* Features */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-[#8B5E3C] mb-4">Features Included</h2>
        <ul className="list-disc list-inside space-y-2 text-[#6E5140]">
          {service.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate("/checkout", { state: { serviceName: service.title } })}
          className="bg-yellow-800 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-lg transition"
        >
          Select & Proceed
        </button>
      </div>
    </div>
  );
}
