import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaLock, FaArrowLeft } from "react-icons/fa";

const Cartcheckout = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "cod",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Order placed successfully!");
  };

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-6 font-sans overflow-x-hidden">
      {/* Header */}
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-3">
        🧾 Checkout – Artora
      </h1>
      <p className="text-center text-gray-500 mb-10">
        Secure checkout • Handmade with love
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Address Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm p-8 space-y-6"
        >
          <h2 className="text-xl font-bold text-gray-800">
            Shipping Details
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none"
          />

          <textarea
            name="address"
            placeholder="Full Address"
            value={form.address}
            onChange={handleChange}
            required
            rows="3"
            className="w-full border rounded-lg px-4 py-3 outline-none"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              required
              className="border rounded-lg px-4 py-3 outline-none"
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={form.state}
              onChange={handleChange}
              required
              className="border rounded-lg px-4 py-3 outline-none"
            />
          </div>

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none"
          />

          {/* Payment */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">
              Payment Method
            </h3>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={form.payment === "cod"}
                onChange={handleChange}
              />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-2 mt-2 text-gray-400">
              <input type="radio" disabled />
              Online Payment (Coming Soon)
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-blue-700
                       text-white py-3 rounded-xl font-semibold text-lg
                       hover:from-blue-600 hover:to-blue-800 transition"
          >
            Place Order
          </button>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <FaLock />
            Secure checkout
          </div>
        </form>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm p-8 h-fit">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Order Summary
          </h2>

          <div className="space-y-3 text-gray-600">
            <div className="flex justify-between">
              <span>Items Total</span>
              <span>₹6,999</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹50</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>₹48</span>
            </div>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg text-gray-800">
            <span>Total</span>
            <span>₹7,097</span>
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-2 mt-6 text-blue-600 hover:underline"
          >
            <FaArrowLeft /> Back to Cart
          </Link>
        </div>
      </div>

      <p className="text-center text-sm text-gray-500 mt-14">
        © 2025 Artora • Safe • Handmade • Ethical
      </p>
    </div>
  );
};

export default Cartcheckout;
