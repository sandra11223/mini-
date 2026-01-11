import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaLock } from "react-icons/fa";

const Checkout = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-50 flex flex-col px-6 md:px-12 py-12">
      
    
      <Link
        to="/cart"
        className="flex items-center gap-2 text-blue-600 mb-6 hover:underline">
        <FaArrowLeft /> Back to Cart
      </Link>

      <h1 className="text-3xl font-bold text-center mb-10">
        Checkout
      </h1>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* LEFT – Shipping & Payment */}
        <div className="md:col-span-2 bg-white rounded-xl shadow p-8">
          
          {/* Shipping */}
          <h2 className="text-xl font-semibold mb-4">
            Shipping Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <input type="text" placeholder="Full Name" className="border rounded px-4 py-2 w-full" />
            <input type="email" placeholder="Email Address" className="border rounded px-4 py-2 w-full" />
            <input type="text" placeholder="Phone Number" className="border rounded px-4 py-2 w-full" />
            <input type="text" placeholder="City" className="border rounded px-4 py-2 w-full" />
            <input type="text" placeholder="State" className="border rounded px-4 py-2 w-full" />
            <input type="text" placeholder="Pincode" className="border rounded px-4 py-2 w-full" />
            <textarea rows="3" placeholder="Full Address" className="border rounded px-4 py-2 w-full md:col-span-2" />
          </div>

          {/* Payment */}
          <h2 className="text-xl font-semibold mb-4">
            Payment Method
          </h2>

          <div className="space-y-3 mb-8">
            <label className="flex items-center gap-3">
              <input type="radio" name="payment" defaultChecked />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-3">
              <input type="radio" name="payment" />
              UPI / Card / Net Banking
            </label>
          </div>
        </div>

        {/* RIGHT – Order Summary */}
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="text-xl font-semibold mb-6">
            Order Summary
          </h2>

          <div className="flex gap-4 mb-4">
            <img
              src="https://m.media-amazon.com/images/I/51u+Ax1Nr4L._AC_UY1100_.jpg"
              alt="Product"
              className="w-20 h-20 object-cover rounded"
            />
            <div>
              <h3 className="font-semibold">
                Handmade Silver Necklace
              </h3>
              <p className="text-sm text-gray-500">
                Quantity: 1
              </p>
              <p className="text-blue-600 font-semibold">
                ₹1,299
              </p>
            </div>
          </div>

          <hr className="my-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹1,299</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹50</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>₹1,349</span>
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

export default Checkout;
