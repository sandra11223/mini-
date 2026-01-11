import React from "react";
import { FaHome, FaStore, FaThLarge, FaPhoneAlt } from "react-icons/fa";
import { FaPaintBrush } from "react-icons/fa";


const Contact = () => {
  return (
    <div className="min-h-screen bg-[#f9f7f4] flex flex-col">
     
      <header className="bg-white shadow-sm px-10 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-teal-600 text-center md:text-left mb-4 md:mb-0 flex items-center gap-2 justify-center md:justify-start">
                    <FaPaintBrush className="text-teal-600" />
                    Artora
                  </h1>
        <nav className="flex gap-6 text-sm text-gray-600">
  <a
    href="/profile"
    className="flex items-center gap-2 hover:text-emerald-600"
  >
    <FaHome /> Home
  </a>

  <a
    href="/shop"
    className="flex items-center gap-2 hover:text-emerald-600"
  >
    <FaStore /> Shop
  </a>

  <a
    href="/products"
    className="flex items-center gap-2 hover:text-emerald-600"
  >
    <FaThLarge /> Collections
  </a>

  <a
    href="/contact"
    className="flex items-center gap-2 text-emerald-600 font-medium"
  >
    <FaPhoneAlt /> Contact
  </a>
</nav>

      </header>

      
      <main className="flex-1 px-10 py-16">
        <div className="w-full bg-white rounded-xl shadow p-10">
        
          <div className="text-center mb-10">
            <h2 className="text-3xl font-semibold mb-2">Contact Us</h2>
            <p className="text-gray-600">
              We’d love to hear from you. Reach out for any queries about our handmade products.
            </p>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      
            <div>
              <h3 className="text-lg font-semibold text-emerald-600 mb-4">
                Get in Touch
              </h3>

              <p className="text-gray-600 mb-3">
                <strong>Website:</strong> Artora – Online Handmade Store
              </p>
              <p className="text-gray-600 mb-3">
                <strong>Email:</strong> sandra@artora.com
              </p>
              <p className="text-gray-600 mb-3">
                <strong>Owner:</strong> Sandra
              </p>
              <p className="text-gray-600 mb-3">
                <strong>Business Type:</strong> Online Handmade Products
              </p>
              <p className="text-gray-600 mb-6">
                <strong>Support Hours:</strong> Monday – Saturday | 10:00 AM – 6:00 PM
              </p>

              <p className="text-sm text-gray-500 leading-relaxed">
                Artora is an online platform dedicated to selling unique handmade
                products crafted by skilled artisans. Each product is carefully
                designed to reflect creativity, tradition, and sustainability.
              </p>
            </div>

            {/* Right side (form) */}
            <div>
              <h3 className="text-lg font-semibold text-emerald-600 mb-4">
                Send a Message
              </h3>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border rounded px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="w-full border rounded px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 rounded transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      
      <footer className="bg-white border-t py-4 text-center text-xs text-gray-400">
        © 2025 Artora | Online Handmade Products Store
      </footer>
    </div>
  );
};

export default Contact;