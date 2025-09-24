import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

export default function ThankYou() {
  const location = useLocation();
  const navigate = useNavigate();
  const { service, address, slot, paymentMethod } = location.state || {};

  if (!service) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-600">No booking details found!</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-yellow-800 hover:bg-yellow-700 text-white font-semibold py-2 px-4 rounded-md"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 mt-16 bg-white rounded-xl shadow-lg text-center">
      <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto mb-4" />
      <h1 className="text-3xl font-bold text-[#4B382A] mb-2">Booking Confirmed!</h1>
      <p className="text-[#6E5140] mb-6">
        Thank you for booking your service. Here are your booking details:
      </p>

      <div className="text-left max-w-md mx-auto mb-6 space-y-2">
        <p><strong>Service:</strong> {service}</p>
        {slot?.date && <p><strong>Date:</strong> {slot.date}</p>}
        {slot?.time && <p><strong>Time:</strong> {slot.time}</p>}
        <p><strong>Package:</strong> Luxe</p>
        <p><strong>Payment Method:</strong> {paymentMethod}</p>
        <div className="mt-4">
          <h3 className="font-semibold text-[#8B5E3C] mb-1">Address:</h3>
          <p>{address?.name}</p>
          <p>{address?.phone}</p>
          <p>{address?.street}, {address?.city} - {address?.pincode}</p>
        </div>
      </div>

      <button
        onClick={() => navigate("/")}
        className="bg-yellow-800 hover:bg-yellow-700 text-white font-semibold py-2 px-6 rounded-md transition"
      >
        Back to Home
      </button>
    </div>
  );
}
