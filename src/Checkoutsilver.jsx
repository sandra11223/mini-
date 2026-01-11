import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaLock } from "react-icons/fa";

const Checkoutsilver = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-50 px-6 md:px-16 py-12">
      
      
      <Link
        to="/cart"
        className="flex items-center gap-2 text-blue-600 mb-6 hover:underline">
        <FaArrowLeft /> Back to Cart
      </Link>

      <h1 className="text-3xl font-bold text-center mb-10">
        Checkout
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        
        <div className="md:col-span-2 bg-white rounded-xl shadow p-8">
          <h2 className="text-xl font-semibold mb-6">
            Shipping Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border rounded px-4 py-2" placeholder="Full Name" />
            <input className="border rounded px-4 py-2" placeholder="Email" />
            <input className="border rounded px-4 py-2" placeholder="Phone Number" />
            <input className="border rounded px-4 py-2" placeholder="City" />
            <input className="border rounded px-4 py-2" placeholder="State" />
            <input className="border rounded px-4 py-2" placeholder="Pincode" />
            <textarea
              className="border rounded px-4 py-2 md:col-span-2"
              rows="3"
              placeholder="Full Address"
            />
          </div>

          <h2 className="text-xl font-semibold mt-8 mb-4">
            Payment Method
          </h2>

          <div className="space-y-3">
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" defaultChecked />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" />
              UPI / Card / Net Banking
            </label>
          </div>
        </div>

      
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="text-xl font-semibold mb-6">
            Order Summary
          </h2>

          <div className="flex gap-4 mb-4">
            <img
              src="https://cdnmedia-breeze.vaibhavjewellers.com/media/catalog/product/cache/35e64ddb4d7712d39b0a6cf34b1ef253/image/27026fdf0/silver-starlight-party-wear-necklace-set-6176mhoca23250.jpg"
              alt="Silver Jewellery"
              className="w-20 h-20 object-cover rounded"
            />
            <div>
              <h3 className="font-semibold">
                Handcrafted Silver Jewellery
              </h3>
              <p className="text-sm text-gray-500">Qty: 1</p>
              <p className="text-blue-600 font-semibold">₹2,499</p>
            </div>
          </div>

          <hr className="my-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹2,499</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹50</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>₹2,549</span>
            </div>
          </div>

          <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-800 transition flex items-center justify-center gap-2">
            <FaLock /> Place Order
          </button>

          <p className="text-xs text-gray-500 text-center mt-4">
            Secure checkout powered by Artora
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkoutsilver;
