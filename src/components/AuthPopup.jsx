import { Fragment, useState, useEffect } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon, UserIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import axios from "axios";

export default function AuthPopup({ close, onLoginSuccess }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [step, setStep] = useState("form"); // "form" | "otp"
  const [form, setForm] = useState({
    fullName: "",
    dob: "",
    address: "",
    whatsapp: "",
    email: "",
    referral: "",
  });
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const API_BASE = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;

  // Auto-hide messages
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Handle Login/Register submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (mode === "register") {
        // Register user + send OTP
        await axios.post(`${API_BASE}/register`, form);
        await axios.post(`${API_BASE}/send-otp`, { whatsapp: form.whatsapp });
        setMessage("OTP sent to your WhatsApp number!");
        setStep("otp");
      } else {
        // Login flow → send OTP
        await axios.post(`${API_BASE}/send-otp`, { whatsapp: form.whatsapp });
        setMessage("OTP sent to your WhatsApp number!");
        setStep("otp");
      }
    } catch (err) {
      if (mode === "login" && err.response?.status === 404) {
        setMode("register");
        setStep("form");
        setMessage("Number not found. Please register.");
      } else {
        setError(err.response?.data?.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP verification
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/verify-otp`, {
        whatsapp: form.whatsapp,
        otp,
      });
      const user = res.data.user;
      setMessage("Login successful!");
      onLoginSuccess(user);
      close();
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // Handle Resend OTP
  const handleResendOtp = async () => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await axios.post(`${API_BASE}/send-otp`, { whatsapp: form.whatsapp });
      setMessage("OTP resent successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Transition.Root show={true} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={close}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-gradient-to-br from-white/95 to-slate-50/95 backdrop-blur-lg border border-slate-200/50 shadow-2xl transition-all relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 via-transparent to-rose-50/30 pointer-events-none"></div>
                
                <div className="relative z-10 p-8">
                  {/* Close Button */}
                  <button
                    onClick={close}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100/80 hover:bg-slate-200/80 flex items-center justify-center transition-all duration-200 group"
                  >
                    <XMarkIcon className="w-5 h-5 text-slate-600 group-hover:text-slate-800" />
                  </button>

                  {/* Header */}
                  <div className="text-center mb-8">
                    {/* Logo or Brand Icon */}
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 border-2 border-amber-200/50 mb-4">
                      <UserIcon className="w-8 h-8 text-amber-700" />
                    </div>
                    
                    <Dialog.Title className="text-2xl font-bold mb-2 bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent">
                      {step === "otp"
                        ? "Verify OTP"
                        : mode === "login"
                        ? "Welcome Back"
                        : "Join Saundarya"}
                    </Dialog.Title>
                    
                    <p className="text-slate-600 text-sm">
                      {step === "otp"
                        ? "Enter the OTP sent to your WhatsApp"
                        : mode === "login"
                        ? "Sign in to book your beauty services"
                        : "Create your account for premium beauty services"}
                    </p>
                    
                    <div className="w-12 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto mt-3 rounded-full"></div>
                  </div>

                  {/* Messages */}
                  {message && (
                    <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50">
                      <p className="text-emerald-700 text-sm text-center font-medium">{message}</p>
                    </div>
                  )}
                  {error && (
                    <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-rose-50 to-red-50 border border-rose-200/50">
                      <p className="text-rose-700 text-sm text-center font-medium">{error}</p>
                    </div>
                  )}

                  {/* Form Section */}
                  {step === "form" && (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {mode === "register" && (
                        <>
                          <div className="relative">
                            <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              placeholder="Full Name"
                              value={form.fullName}
                              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                              className="w-full pl-10 pr-4 py-3 border border-slate-300/50 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 text-slate-700 placeholder-slate-400"
                              required
                            />
                          </div>
                          
                          <input
                            type="date"
                            placeholder="Date of Birth"
                            value={form.dob}
                            onChange={(e) => setForm({ ...form, dob: e.target.value })}
                            className="w-full px-4 py-3 border border-slate-300/50 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 text-slate-700"
                            required
                          />
                          
                          <input
                            type="text"
                            placeholder="Address"
                            value={form.address}
                            onChange={(e) => setForm({ ...form, address: e.target.value })}
                            className="w-full px-4 py-3 border border-slate-300/50 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 text-slate-700 placeholder-slate-400"
                            required
                          />
                          
                          <div className="relative">
                            <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="email"
                              placeholder="Email Address"
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              className="w-full pl-10 pr-4 py-3 border border-slate-300/50 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 text-slate-700 placeholder-slate-400"
                            />
                          </div>
                          
                          <input
                            type="text"
                            placeholder="Referral Code (optional)"
                            value={form.referral}
                            onChange={(e) => setForm({ ...form, referral: e.target.value })}
                            className="w-full px-4 py-3 border border-slate-300/50 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 text-slate-700 placeholder-slate-400"
                          />
                        </>
                      )}

                      <div className="relative">
                        <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="tel"
                          placeholder="WhatsApp / Mobile Number"
                          value={form.whatsapp}
                          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 border border-slate-300/50 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 text-slate-700 placeholder-slate-400"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-amber-500 to-rose-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-rose-600 focus:outline-none focus:ring-2 focus:ring-amber-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                      >
                        {loading ? (
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>Please wait...</span>
                          </div>
                        ) : (
                          mode === "login" ? "Sign In" : "Create Account"
                        )}
                      </button>
                      
                      {/* Mode Toggle */}
                      <div className="text-center pt-4 border-t border-slate-200/50">
                        <p className="text-slate-600 text-sm">
                          {mode === "login" ? "Don't have an account?" : "Already have an account?"}
                          <button
                            type="button"
                            onClick={() => setMode(mode === "login" ? "register" : "login")}
                            className="ml-2 text-amber-600 hover:text-amber-700 font-medium transition-colors duration-200"
                          >
                            {mode === "login" ? "Sign Up" : "Sign In"}
                          </button>
                        </p>
                      </div>
                    </form>
                  )}

                  {/* OTP Section */}
                  {step === "otp" && (
                    <form onSubmit={handleVerifyOtp} className="space-y-6">
                      <div className="text-center">
                        <div className="inline-flex items-center gap-2 bg-slate-100/80 rounded-full px-4 py-2 mb-4">
                          <PhoneIcon className="w-4 h-4 text-slate-600" />
                          <span className="text-slate-700 text-sm font-medium">{form.whatsapp}</span>
                        </div>
                      </div>
                      
                      <input
                        type="text"
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300/50 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 text-slate-700 placeholder-slate-400 text-center text-lg font-medium tracking-widest"
                        maxLength="6"
                        required
                      />

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setStep("form")}
                          className="flex-1 border border-slate-300/50 text-slate-700 py-3 px-6 rounded-xl hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400/50 transition-all duration-200 font-medium"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-1 bg-gradient-to-r from-amber-500 to-rose-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-rose-600 focus:outline-none focus:ring-2 focus:ring-amber-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                        >
                          {loading ? (
                            <div className="flex items-center justify-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              <span>Verifying...</span>
                            </div>
                          ) : (
                            "Verify OTP"
                          )}
                        </button>
                      </div>
                      
                      {/* Resend OTP */}
                      <div className="text-center pt-4 border-t border-slate-200/50">
                        <p className="text-slate-600 text-sm mb-2">Didn't receive the OTP?</p>
                        <button
                          type="button"
                          onClick={handleResendOtp}
                          disabled={loading}
                          className="text-amber-600 hover:text-amber-700 font-medium transition-colors duration-200 disabled:opacity-50"
                        >
                          Resend OTP
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
