import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Profile({ user, setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    dob: "",
    address: "",
    whatsapp: "",
    email: "",
    referral: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      setForm({
        fullName: user.fullName || "",
        dob: user.dob || "",
        address: user.address || "",
        whatsapp: user.whatsapp || "",
        email: user.email || "",
        referral: user.referral || "",
      });
    }
  }, [user, navigate]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth/update/${user._id}`, form);
      setMessage("Profile updated successfully!");
      const updatedUser = await axios.get(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth/${user._id}`);
      if (updatedUser.data.user) {
        setUser(updatedUser.data.user);
        setForm({
          fullName: updatedUser.data.user.fullName || "",
          dob: updatedUser.data.user.dob || "",
          address: updatedUser.data.user.address || "",
          whatsapp: updatedUser.data.user.whatsapp || "",
          email: updatedUser.data.user.email || "",
          referral: updatedUser.data.user.referral || "",
        });
      }
    } catch (err) {
      console.error(err.response?.data || err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-4">
      {/* Logo */}
      <img src="/images/logo.png" alt="Logo" className="w-32 md:w-40 mb-6" />

      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-md">
        {/* View Profile Section */}
        <div className="space-y-3 border-r pr-4">
          <h2 className="text-xl font-semibold">Profile Info</h2>
          <p><strong>Full Name:</strong> {form.fullName}</p>
          <p><strong>Date of Birth:</strong> {form.dob}</p>
          <p><strong>Address:</strong> {form.address}</p>
          <p><strong>WhatsApp:</strong> {form.whatsapp}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Referral:</strong> {form.referral}</p>
        </div>

        {/* Update Profile Section */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Update Profile</h2>
          {message && <p className="text-green-500 mb-2">{message}</p>}
          {error && <p className="text-red-500 mb-2">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4B382A]"
              required
            />
            <input
              type="date"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4B382A]"
            />
            <input
              type="text"
              placeholder="Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4B382A]"
            />
            <input
              type="tel"
              placeholder="WhatsApp / Mobile Number"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4B382A]"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4B382A]"
            />
            <input
              type="text"
              placeholder="Referral Code (if any)"
              value={form.referral}
              onChange={(e) => setForm({ ...form, referral: e.target.value })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4B382A]"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4B382A] text-white py-2 rounded-md hover:bg-[#6B4F35] transition disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mt-6 text-[#4B382A] font-medium hover:underline"
      >
        &larr; Back
      </button>
    </div>
  );
}
