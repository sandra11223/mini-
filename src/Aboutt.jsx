import React from "react";
import { Link } from "react-router-dom";
import { FaPaintBrush } from "react-icons/fa";
import {
  FaHome,
  FaStore,
  FaThLarge,
  FaInfoCircle,
  FaPhone,
  
} from "react-icons/fa";


const Aboutt = () => {
  return (
    <div className="min-h-screen w-screen bg-[#f9f7f4] flex flex-col overflow-x-hidden">

      
      <header className="bg-white shadow-sm px-4 md:px-10 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <h1 className="text-2xl font-bold text-teal-600 text-center md:text-left mb-4 md:mb-0 flex items-center gap-2 justify-center md:justify-start">
                    <FaPaintBrush className="text-teal-600" />
                    Artora
                  </h1>
<nav className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
  <Link to="/" className="flex items-center gap-2 hover:text-emerald-600">
    <FaHome /> Home
  </Link>
  <Link to="/shop" className="flex items-center gap-2 hover:text-emerald-600">
    <FaStore /> Shop
  </Link>
  <Link to="/collections" className="flex items-center gap-2 hover:text-emerald-600">
    <FaThLarge /> Collections
  </Link>
  <Link to="/abt" className="flex items-center gap-2 text-emerald-600 font-medium">
    <FaInfoCircle /> About
  </Link>
  <Link to="/contact" className="flex items-center gap-2 hover:text-emerald-600">
    <FaPhone /> Contact
  </Link>
</nav>

      </header>

     
      <main className="flex-1 px-4 md:px-10 py-10 md:py-16">
        <div className="w-full max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-10">

        
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">
              About Artora
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              Celebrating creativity through handmade products
            </p>
          </div>

          <div className="space-y-5 text-gray-700 leading-relaxed text-sm md:text-base">
            <p>
              <strong>Artora</strong> is an online handmade products store created
              with the vision of bringing unique, handcrafted items directly to
              customers who value creativity, tradition, and authenticity.
            </p>

            <p>
              Our platform supports skilled artisans by providing them a digital
              space to showcase their handmade creations. Each product at Artora
              is carefully crafted using traditional techniques and high-quality
              materials.
            </p>

            <p>
              From handmade candles and soaps to home décor, fabric products,
              and personalized gifts, Artora offers a wide range of products
              designed with love and care.
            </p>

            <p>
              This project is developed as an educational mini project to
              demonstrate modern web design concepts while promoting sustainable
              and ethical handmade businesses.
            </p>
          </div>

     
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 md:mt-12">
            <div className="bg-[#f9f7f4] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-emerald-600 mb-2">
                Our Mission
              </h3>
              <p className="text-gray-700 text-sm">
                To connect customers with authentic handmade products while
                empowering artisans and preserving traditional craftsmanship.
              </p>
            </div>

            <div className="bg-[#f9f7f4] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-emerald-600 mb-2">
                Our Vision
              </h3>
              <p className="text-gray-700 text-sm">
                To become a trusted online destination for handmade products
                that promote creativity, sustainability, and cultural heritage.
              </p>
            </div>
          </div>


          <div className="mt-10 md:mt-12 text-center">
            <h3 className="text-lg font-semibold mb-2">Project Owner</h3>
            <p className="text-gray-700 font-medium">
              Sandra – Creator of Artora
            </p>
            <p className="text-sm text-gray-500">
              Online Handmade Store 
            </p>
          </div>
        </div>
      </main>


      <footer className="bg-white border-t py-6 text-center text-xs text-gray-400">
        <p>© 2025 Artora. All Rights Reserved.</p>
        <p className="mt-1">Crafted with love for handmade artistry</p>
      </footer>

    </div>
  );
};

export default Aboutt;
