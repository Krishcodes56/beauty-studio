import React from "react";

export default function MediaCoverage() {
  const media = [
    { name: "Times of India", logo: "/images/media1.png" },
    { name: "Hindustan Times", logo: "/images/media2.png" },
    { name: "India Today", logo: "/images/media3.png" },
    { name: "Zoom TV", logo: "/images/media4.png" },
  ];

  return (
    <section className="py-16 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12 text-[#4B382A]">As Featured In</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {media.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center p-4 rounded-xl bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500"
            >
              <img
                src={item.logo}
                alt={item.name}
                className="h-16 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
