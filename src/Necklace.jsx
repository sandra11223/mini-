import React, { useState } from "react";
import { Link } from "react-router-dom";

import { FaLock, FaShoppingCart } from "react-icons/fa";


const Necklace = () => {
  const [qty, setQty] = useState(1);

  return (
    <div className="bg-gray-50 min-h-screen px-6 md:px-16 py-10">
      <p className="text-sm text-gray-500 mb-6">
        Home / Jewellery / Handmade Necklace
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow">
     
        <div>
          <img
            src="https://www.lescalet-jewellery.com/cdn/shop/products/Paraibanecklacebig_900x.jpg?v=1675611987"
            alt="Handmade Necklace"
            className="w-full h-[420px] object-cover rounded-lg"
          />
        </div>

       <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Handmade Beaded Necklace
          </h1>

          <p className="text-sky-600 text-2xl font-semibold mt-2">
            ₹1,299
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed">
            This beautifully handcrafted beaded necklace is created by skilled
            artisans using traditional techniques. Each piece reflects
            elegance, culture, and sustainability—perfect for ethnic and
            modern outfits.
          </p>

        
          <ul className="mt-6 space-y-2 text-gray-600">
            <li>✔ 100% Handmade</li>
            <li>✔ Premium quality beads</li>
            <li>✔ Lightweight & skin-friendly</li>
            <li>✔ Ideal for daily & festive wear</li>
          </ul>

          
          <div className="flex items-center gap-4 mt-6">
            <span className="font-medium">Quantity:</span>
            <div className="flex border rounded">
              <button
                className="px-4 py-1 text-lg"
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
              >
                −
              </button>
              <span className="px-5 py-1">{qty}</span>
              <button
                className="px-4 py-1 text-lg"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>
          </div>

         
          <div className="flex gap-4 mt-8">
           
  <Link
  to="/c"
  className="mt-4 w-full flex items-center justify-center gap-2 text-white bg-gradient-to-r from-blue-500 to-blue-700 py-2 rounded transition hover:from-blue-600 hover:to-blue-800"
>
  <FaShoppingCart className="text-white" />
  <span className="text-white">Add to Cart</span>
</Link>



  <Link
  to="/ncc"
  className="mt-4 w-full flex items-center justify-center gap-2 text-white bg-gradient-to-r from-orange-500 to-orange-700 py-2 rounded transition hover:from-orange-600 hover:to-orange-800"
>
  <FaLock className="text-white" />
  <span className="text-white">Buy Now</span>
</Link>



          </div>

          <p className="text-sm text-gray-500 mt-6">
            ✔ Free shipping across India <br />
            ✔ Easy returns within 7 days
          </p>
        </div>
      </div>

   
      <p className="text-center text-xs text-gray-400 mt-12">
        © 2025 Artora. All rights reserved.
      </p>
    </div>
  );
};

export default Necklace;
