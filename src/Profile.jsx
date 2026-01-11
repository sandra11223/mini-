import React from "react";
import { Link } from "react-router-dom";

import { FaPaintBrush } from "react-icons/fa";
import {
  FaHome,
  FaStore,
  FaThLarge,
  FaUser,
  FaStar,
  FaPhone,
  FaBookOpen,
  FaInfoCircle,
} from "react-icons/fa";


const Profile =() => {
  return (
    <div className="w-screen min-h-screen font-sans text-gray-800 overflow-x-hidden">
      <div className="w-full  shadow-sm sticky top-0 z-50">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center px-6 md:px-12 py-4">
         <h1 className="text-2xl font-bold text-teal-600 text-center md:text-left mb-4 md:mb-0 flex items-center gap-2 justify-center md:justify-start">
            <FaPaintBrush className="text-teal-600" />
            Artora
          </h1>
          <div className="flex flex-wrap justify-center gap-6 text-gray-700 font-medium">
  <Link to="/" className="flex items-center gap-2 hover:text-teal-600">
    <FaHome /> Home
  </Link>

  <Link to="/shop" className="flex items-center gap-2 hover:text-teal-600">
    <FaStore /> Shop
  </Link>

  <Link to="/product" className="flex items-center gap-2 hover:text-teal-600">
    <FaThLarge /> Collections
  </Link>

  <Link to="/login" className="flex items-center gap-2 hover:text-teal-600">
    <FaUser /> Profile
  </Link>

  <Link to="/review" className="flex items-center gap-2 hover:text-teal-600">
    <FaStar /> Reviews
  </Link>

  <Link to="/contact" className="flex items-center gap-2 hover:text-teal-600">
    <FaPhone /> Contact
  </Link>

  <Link to="/jl" className="flex items-center gap-2 hover:text-teal-600">
    <FaBookOpen /> Journal
  </Link>

  <Link to="/abt" className="flex items-center gap-2 hover:text-teal-600">
    <FaInfoCircle /> About
  </Link>
</div>

        </div>
      </div>
      <div
  className="w-full h-[70vh] bg-cover bg-center flex items-center justify-center px-6"
  style={{
    backgroundImage:
      "url('https://img.freepik.com/photos-premium/fils-tissus-colores-pour-projets-creatifs_1162141-81195.jpg?semt=ais_hybrid&w=740&q=80')",
  }}
>

        <div className=" p-10 rounded-xl text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Discover Unique Handcrafted Treasures
          </h2>
          <p className="text-gray-600 mb-6">
            Authentic handmade products crafted by skilled artisans using
            traditional techniques and premium materials.
          </p>
          <input type="text" placeholder="Search products or categories..." list="artora-categories" className="w-full mb-5 px-4 py-3 border rounded"/>

       <datalist id="artora-categories">
          <option value="Handmade Jewelry" />
          <option value="Home Decor" />
          <option value="Ceramic Art" />
          <option value="Handmade Earings"/>
          <option value="Textile Products" />
          <option value="Natural Skincare" />
          <option value="Paintings" />
          <option value="Gift Items" />
       </datalist>

         <Link
  to="/shop"
  className="inline-block bg-blue-600 !text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition"
>
  Shop Now
</Link>

        </div>
      </div>

  
      <section className="w-full px-6 md:px-12 py-16">
        <h3 className="text-xl font-bold mb-10 text-center">
          Featured Collections
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              name: "Handmade Jewelry",
              img: "https://blingon.co.in/wp-content/uploads/2025/07/Bling-On%C2%AE-Real-Rose-Resin-Jhumka-Earrings--Round-Diamond-Shapes-India-No1-Handmade-Jewellery-%E2%9C%A8-2.webp",
              link: "/collections",
            },
            {
              name: "Artisan Home Decor",
              img: "https://m.media-amazon.com/images/I/51Yj104p5ML._AC_UF894,1000_QL80_.jpg",
            },
            {
              name: "Handmade Facial Cleanser",
              img: "https://shop.peepalfarm.org/cdn/shop/files/FacialCleanser1.png?v=1706177372&width=1445",
            },
            {
              name: "Textile Creations",
              img: "https://www.gartexindia.com/wp-content/uploads/2023/12/Untitled-design-4.jpg",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="border rounded-xl p-5 text-center  hover:shadow-xl transition"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-44 w-full object-cover rounded mb-4 hover:scale-110 transition"
              />
              <h4 className="font-medium mb-2">{item.name}</h4>
              <Link to={item.link || "#"} className="text-teal-600 text-sm">
                View Collection →
              </Link>
            </div>
          ))}
        </div>
      </section>

      
      <section className="w-full bg-gray-50 px-6 md:px-12 py-16">
        <h3 className="text-xl font-bold mb-12 text-center">
          Why Choose Artora?
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {["100% Handmade", "Ethically Sourced", "Secure Payments", "Worldwide Shipping"].map(
            (item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <h4 className="font-bold mb-2">{item}</h4>
                <p className="text-sm text-gray-500">
                  Crafted with care by independent artisans
                </p>
              </div>
            )
          )}
        </div>
      </section>

   
      <section className="w-full px-6 md:px-12 py-16">
        <h3 className="text-xl font-bold mb-10 text-center">Best Sellers</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              name: "Handmade Necklace",
              price: "₹1,299",
              img: "https://i.pinimg.com/736x/a1/77/d4/a177d4f5ab78c36bc44d216d6ab271b4.jpg",
              link: "/nc",
            },
            {
              name: "Decorative Wooden Bowl",
              price: "₹1,899",
              img: "https://m.media-amazon.com/images/I/81XYTSODr6L.jpg",
            },
            {
              name: "Hand-Painted Ceramic Vase",
              price: "₹2,499",
              img: "https://i.pinimg.com/736x/35/ed/6e/35ed6e89b51e62a2c852ba573b1dccde.jpg",
            },
            {
              name: "Handmade Earings",
              price: "₹999",
              img: "https://new.pandorasartjewellery.com/wp-content/uploads/2024/10/P7290BE41-6000_-1.jpg",
            },
          ].map((item, index) => (
            <div key={index} className="border rounded-xl p-4 bg-white hover:shadow-xl transition">
              <img src={item.img} alt={item.name} className="h-44 w-full object-cover rounded mb-4 hover:scale-110 transition" />
              <h4 className="font-medium">{item.name}</h4>
              <p className="text-teal-600 font-semibold mb-3">{item.price}</p>
              <Link
                to={item.link || "#"}
                className="block text-center bg-teal-500 text-white py-2 rounded hover:bg-teal-600"
              >
                View Product
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-teal-700 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join the Artora Community
          </h2>
          <p className="mb-6 text-teal-100">
            Get updates on new handcrafted collections & exclusive offers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-3 rounded-full text-gray-800 w-full sm:w-80"
            />
            <button className="bg-white text-teal-700 px-8 py-3 rounded-full font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      
      <footer className="bg-gray-900 text-gray-300 px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto text-sm">
          <div>
            <h4 className="text-white font-semibold mb-3">Artora</h4>
            <p>Celebrating authentic handmade craftsmanship.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Shop</h4>
            <p>All Products</p>
            <p>New Arrivals</p>
            <p>Best Sellers</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <p>About Us</p>
            <p>Contact</p>
            <p>Careers</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Support</h4>
            <p>FAQs</p>
            <p>Shipping</p>
            <p>Returns</p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-10">
          © 2025 Artora. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Profile;
