import React from "react";
import { Link } from "react-router-dom";

const Necklacecart = () => {
  return (
    <div className="min-h-screen w-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white w-full max-w-4xl p-8 rounded-xl shadow-lg">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Shopping Cart
        </h1>

        {/* Cart Item */}
        <div className="flex flex-col md:flex-row items-center gap-6 border-b pb-6 mb-6">
          
          {/* Product Image */}
          <img
            src="https://www.lescalet-jewellery.com/cdn/shop/products/Paraibanecklacebig_900x.jpg?v=1675611987"
            alt="Handmade Necklace"
            className="w-40 h-40 object-cover rounded-lg"
          />

          {/* Product Details */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-xl font-semibold text-gray-800">
              Handmade Beaded Necklace
            </h2>
            <p className="text-gray-500 mt-1">
              Premium handcrafted jewellery
            </p>
          </div>

          {/* Price */}
          <div className="text-lg font-semibold text-gray-800">
            ₹1,299
          </div>
        </div>

        {/* Total Section */}
        <div className="flex justify-between items-center mb-8">
          <span className="text-xl font-semibold">Total</span>
          <span className="text-xl font-bold text-emerald-600">
            ₹1,299
          </span>
        </div>

       
        <div className="flex justify-end">
          <Link
            to="/ncc"
            className="bg-sky-200 text-white px-8 py-3 rounded-lg text-lg hover:bg-sky-200 transition"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Necklacecart;
