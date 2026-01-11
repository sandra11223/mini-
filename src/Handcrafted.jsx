import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaLock } from "react-icons/fa";


const Handcrafted = () => {
  const [qty, setQty] = useState(1);

  const price = 2499;
  const total = price * qty;

  return (
    <div className="w-screen min-h-screen  flex flex-col md:flex-row">
      
      <div className="md:w-1/2 w-full  flex items-center justify-center p-8">
        <img
          src="https://m.media-amazon.com/images/I/51u+Ax1Nr4L._AC_UY1100_.jpg"
          alt="Handcrafted Silver Pendant"
          className="w-full h-full max-h-[600px] object-contain rounded-lg"
        />
      </div>

      <div className="md:w-1/2 w-full bg-white p-8 md:p-14 flex flex-col justify-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Handcrafted Silver Pendant
        </h1>

        <p className="text-2xl text-blue-700 font-semibold mb-6">
          ₹ {price}
        </p>

        <p className="text-gray-600 mb-8 max-w-xl">
          A beautifully handcrafted silver pendant made by skilled artisans.
          Perfect for daily wear and special occasions. Each piece is unique
          and reflects traditional craftsmanship.
        </p>

        <div className="flex items-center gap-4 mb-6">
          <label className="text-gray-700 font-medium">Quantity</label>
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="w-24 border rounded-md px-3 py-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <p className="text-xl font-semibold text-gray-800 mb-8">
          Total: ₹ {total}
        </p>

        <Link to="/buy">
  <button className="w-full md:w-64 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-4 rounded-lg hover:from-blue-600 hover:to-blue-800 transition text-lg">
    <FaLock />
    Buy Now
  </button>
</Link>

      </div>
    </div>
  );
};

export default Handcrafted;
