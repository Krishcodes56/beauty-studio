import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarIcon, ClockIcon, MapPinIcon, CreditCardIcon } from "@heroicons/react/24/solid";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const service = location.state?.serviceName || "Selected Service";

  const [step, setStep] = useState(1);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    pincode: "",
  });

  const [slot, setSlot] = useState({ date: "", time: "" });
  const [paymentMethod, setPaymentMethod] = useState("");
  const [coupon, setCoupon] = useState("");

  const handleAddressChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });
  const handleSlotChange = (e) => setSlot({ ...slot, [e.target.name]: e.target.value });

  const validateAddress = () =>
    address.name && address.phone && address.street && address.city && address.pincode;

  const handleNextStep = () => {
    if (step === 1 && !validateAddress()) {
      alert("Please fill all address fields!");
      return;
    }
    if (step === 2 && (!slot.date || !slot.time)) {
      alert("Please select date and time!");
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => setStep(step - 1);

  const handleConfirm = () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }
    navigate("/thank-you", { state: { service, address, slot, paymentMethod, coupon } });
  };

  // Framer motion variants for step animation
  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  // Disable weekends
  const isWeekend = (dateStr) => {
    const day = new Date(dateStr).getDay();
    return day === 0 || day === 6;
  };

  // Dummy available time slots
  const timeSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "04:30 PM", "06:00 PM"];
  const unavailableSlots = (date) => {
    if (!date) return [];
    // Simulate: 1:00 PM unavailable today
    const today = new Date().toISOString().split("T")[0];
    if (date === today) return ["01:00 PM"];
    return [];
  };

  return (
    <div className="max-w-6xl mx-auto p-6 md:flex gap-6">
      {/* Left: Steps */}
      <div className="flex-1 bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-[#4B382A] mb-4">Checkout</h2>

        {/* Stepper */}
        <div className="flex mb-6 space-x-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 text-center py-2 rounded-lg font-semibold ${
                step === s ? "bg-yellow-800 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {s === 1 && "Address"}
              {s === 2 && "Slot"}
              {s === 3 && "Payment"}
            </div>
          ))}
        </div>

        {/* Step content */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={stepVariants}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center border p-2 rounded-md">
              <MapPinIcon className="w-6 h-6 text-gray-500 mr-2" />
              <input
                name="name"
                value={address.name}
                onChange={handleAddressChange}
                placeholder="Full Name"
                className="w-full border-none focus:ring-0 outline-none"
              />
            </div>
            <input
              name="phone"
              value={address.phone}
              onChange={handleAddressChange}
              placeholder="Phone"
              className="w-full border p-2 rounded-md"
            />
            <input
              name="street"
              value={address.street}
              onChange={handleAddressChange}
              placeholder="Street Address"
              className="w-full border p-2 rounded-md"
            />
            <input
              name="city"
              value={address.city}
              onChange={handleAddressChange}
              placeholder="City"
              className="w-full border p-2 rounded-md"
            />
            <input
              name="pincode"
              value={address.pincode}
              onChange={handleAddressChange}
              placeholder="Pincode"
              className="w-full border p-2 rounded-md"
            />
            <button
              onClick={handleNextStep}
              className="bg-yellow-800 hover:bg-yellow-700 text-white font-semibold py-2 px-4 rounded-md mt-2"
            >
              Next
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={stepVariants}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-[#4B382A] mb-2">Select Your Slot</h3>

            {/* Date Picker */}
            <div className="flex items-center border p-2 rounded-md">
              <CalendarIcon className="w-6 h-6 text-gray-500 mr-2" />
              <input
                type="date"
                name="date"
                min={new Date().toISOString().split("T")[0]}
                value={slot.date}
                onChange={(e) => {
                  if (isWeekend(e.target.value)) {
                    alert("Weekends not allowed. Please select a weekday.");
                    return;
                  }
                  handleSlotChange(e);
                  setSlot({ ...slot, time: "" });
                }}
                className="w-full border-none focus:ring-0 outline-none"
              />
            </div>

            {/* Time Slots */}
            {slot.date && (
              <div>
                <p className="text-sm text-gray-600 mb-1">Available Time Slots:</p>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((t) => {
                    const unavailable = unavailableSlots(slot.date).includes(t);
                    return (
                      <button
                        key={t}
                        disabled={unavailable}
                        onClick={() => setSlot({ ...slot, time: t })}
                        className={`py-2 px-3 rounded-md text-sm font-semibold ${
                          unavailable
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                            : slot.time === t
                            ? "bg-yellow-800 text-white"
                            : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                        } transition`}
                      >
                        <ClockIcon className="w-4 h-4 inline mr-1" />
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex justify-between mt-4">
              <button
                onClick={handlePrevStep}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-md"
              >
                Back
              </button>
              <button
                onClick={handleNextStep}
                className="bg-yellow-800 hover:bg-yellow-700 text-white font-semibold py-2 px-4 rounded-md"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={stepVariants}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <h3 className="font-semibold text-[#4B382A] mb-2 flex items-center">
              <CreditCardIcon className="w-5 h-5 mr-2" />
              Select Payment Method
            </h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="payment"
                  value="Pay on Site"
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="form-radio"
                />
                <span>Pay on Site (Cash/Card)</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="payment"
                  value="Online Payment"
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="form-radio"
                />
                <span>Online Payment (Razorpay)</span>
              </label>
            </div>

            {/* Coupon */}
            <div className="mt-4">
              <input
                type="text"
                placeholder="Apply Coupon"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="w-full border p-2 rounded-md"
              />
            </div>

            <div className="flex justify-between mt-4">
              <button
                onClick={handlePrevStep}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-md"
              >
                Back
              </button>
              <button
                onClick={handleConfirm}
                className="bg-yellow-800 hover:bg-yellow-700 text-white font-semibold py-2 px-4 rounded-md"
              >
                Confirm & Pay
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Right: Booking Summary */}
      <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="font-bold text-xl mb-4 text-[#4B382A]">Booking Summary</h3>
        <p className="mb-2"><strong>Service:</strong> {service}</p>
        {step > 1 && <p className="mb-2"><strong>Date:</strong> {slot.date}</p>}
        {step > 1 && <p className="mb-2"><strong>Time:</strong> {slot.time}</p>}
        {step > 0 && (
          <>
            <p className="mb-2"><strong>Package:</strong> Luxe</p>
            <p className="mb-2"><strong>Price:</strong> ₹1200</p>
          </>
        )}
        {coupon && <p className="mb-2 text-green-600"><strong>Coupon Applied:</strong> {coupon}</p>}
        <hr className="my-2" />
        <p className="font-semibold"><strong>Total:</strong> ₹{coupon ? 1000 : 1200}</p>
      </div>
    </div>
  );
}
