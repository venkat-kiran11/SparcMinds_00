import React, { useState, useEffect } from "react";

/* Reusable label with red star */
const RequiredLabel = ({ text }) => (
  <label className="block text-sm font-semibold text-gray-700 mb-1">
    {text} <span className="text-red-500">*</span>
  </label>
);

export default function AutoRegisterPopup() {
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    role: "",
    timeSlot: "",
    countryCode: "+91",
    mobile: "",
    message: "",
  });

  /* Open popup every 10 seconds */
  useEffect(() => {
    const timer = setInterval(() => {
      setIsOpen(true);
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  /* Handle input change */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* Submit */
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, college, role, timeSlot, mobile, message } = formData;

    if (!name || !email || !college || !role || !timeSlot || !mobile || !message) {
      alert("Please fill all required fields");
      return;
    }

    console.log("Form Submitted:", formData);
    setIsOpen(false);
  };

  const closePopup = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-3">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closePopup}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 pt-12 max-h-[95vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={closePopup}
          className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-gray-800"
        >
          ✕
        </button>

        <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Get in Touch
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <RequiredLabel text="Email" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your email"
            />
          </div>

          {/* Name & College */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <RequiredLabel text="Full Name" />
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                placeholder="Your name"
              />
            </div>

            <div>
              <RequiredLabel text="College" />
              <input
                name="college"
                value={formData.college}
                onChange={handleInputChange}
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                placeholder="College name"
              />
            </div>
          </div>

          {/* Role & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <RequiredLabel text="Role" />
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full rounded-xl border px-4 py-3 bg-white focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Choose role</option>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="coordinator">Coordinator</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <RequiredLabel text="Time Slot" />
              <select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleInputChange}
                className="w-full rounded-xl border px-4 py-3 bg-white focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Choose time</option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
              </select>
            </div>
          </div>

          {/* Mobile */}
          <div>
            <RequiredLabel text="Mobile" />
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleInputChange}
                className="sm:w-28 w-full rounded-xl border px-4 py-3 bg-white focus:ring-2 focus:ring-indigo-500"
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
              </select>

              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                className="flex-1 rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                placeholder="Mobile number"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <RequiredLabel text="Message" />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows={3}
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500"
              placeholder="How can we help?"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold shadow-lg hover:opacity-90"
          >
            SUBMIT REGISTRATION
          </button>
        </form>
      </div>
    </div>
  );
}
