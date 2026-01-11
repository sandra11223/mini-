import React from "react";
import { Link } from "react-router-dom";

const Buynow = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-50 flex items-center justify-center px-6 md:px-12 py-12">
      
      <div className="w-full max-w-4xl bg-white rounded-xl shadow p-6 md:p-8">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Your Cart
        </h1>

        <div className="flex gap-6 items-center border-b pb-4 mb-6">
          <img
            src="https://m.media-amazon.com/images/I/51u+Ax1Nr4L._AC_UY1100_.jpg"
            alt="Product"
            className="w-32 h-32 object-cover rounded"/>

          <div className="flex-1">
            <h2 className="font-semibold text-lg">
              Handmade Silver Necklace
            </h2>
            <p className="text-gray-500">Quantity: 1</p>
            <p className="text-blue-600 font-semibold">₹1,299</p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <p className="font-semibold text-lg">Total: ₹1,299</p>


          <Link
            to="/check"
            className="bg-blue-100 text-blue-800 px-6 py-3 rounded-lg hover:bg-blue-200 transition font-semibold">
            Proceed to Checkout
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Buynow;
