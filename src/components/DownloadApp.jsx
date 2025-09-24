import React from "react";

export default function DownloadApp() {
  return (
    <section className="py-16 bg-pink-100 hidden">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Download Our App</h2>
        <p className="text-gray-700 mb-6">Get services on your mobile with ease.</p>
        <div className="flex justify-center space-x-4">
          <img src="/images/google-play.png" alt="Google Play" className="h-12 cursor-pointer" />
          <img src="/images/app-store.png" alt="App Store" className="h-12 cursor-pointer" />
        </div>
      </div>
    </section>
  );
}
