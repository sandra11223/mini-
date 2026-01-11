import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaShoppingBag } from "react-icons/fa";

const Silvercart = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-50 px-6 md:px-16 py-12">
      <Link to="/collections" className="flex items-center gap-2 text-blue-600 mb-6">
        <FaArrowLeft /> Continue Shopping
      </Link>

      <h1 className="text-3xl font-bold text-center mb-10">Your Cart</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
        <div className="flex gap-6 items-center border-b pb-6 mb-6">
          <img
            src="https://cdnmedia-breeze.vaibhavjewellers.com/media/catalog/product/cache/35e64ddb4d7712d39b0a6cf34b1ef253/image/27026fdf0/silver-starlight-party-wear-necklace-set-6176mhoca23250.jpg"
            alt="Product"
            className="w-32 h-32 object-cover rounded"
          />

          <div className="flex-1">
            <h2 className="text-lg font-semibold">
              Handcrafted Silver Jewellery
            </h2>
            <p className="text-gray-500">Quantity: 1</p>
            <p className="text-blue-600 font-semibold">₹2,499</p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-lg font-semibold">Total: ₹2,499</p>

         <Link
                     to="/cs"
                     className="bg-blue-100 text-blue-800 px-6 py-3 rounded-lg hover:bg-blue-200 transition font-semibold">
                     Proceed to Checkout
                   </Link>
        </div>
      </div>
    </div>
  );
};

export default Silvercart;
