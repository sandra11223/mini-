import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const Collection = () => {
  const product = {
    name: "Handcrafted Silver Jewellery",
    price: "₹2,499",
    img: "https://cdnmedia-breeze.vaibhavjewellers.com/media/catalog/product/cache/35e64ddb4d7712d39b0a6cf34b1ef253/image/27026fdf0/silver-starlight-party-wear-necklace-set-6176mhoca23250.jpg",
    description:
      "This handcrafted silver jewellery piece is created by skilled artisans using traditional techniques. Perfect for festive occasions, weddings, and elegant everyday wear.",
    material: "925 Pure Silver",
    style: "Traditional & Party Wear",
    care: "Store in a dry place and avoid contact with chemicals.",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">

     
      <div className="px-6 lg:px-20 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

         
          <div>
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-[520px] object-cover rounded-3xl shadow-xl"
            />
          </div>

        
          <div>
            <h1 className="text-4xl font-extrabold mb-4">
              {product.name}
            </h1>

            <p className="text-3xl font-bold text-gray-800 mb-6">
              {product.price}
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>

           
            <div className="space-y-3 mb-10 text-sm text-gray-700">
              <p><strong>Material:</strong> {product.material}</p>
              <p><strong>Style:</strong> {product.style}</p>
              <p><strong>Care:</strong> {product.care}</p>
            </div>

           
            <Link to="/silver">
  <button className="w-full md:w-64 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-4 rounded-lg hover:from-blue-600 hover:to-blue-800 transition text-lg">
    <FaShoppingCart />
    Add to Cart
  </button>
</Link>

          </div>
        </div>
      </div>

     
      <footer className="bg-gray-900 text-gray-300 py-10 text-center text-sm">
        © 2025 Artora. All rights reserved.
      </footer>
    </div>
  );
};

export default Collection;
