import React from "react";
import { Link } from "react-router-dom";
import { FaPaintBrush } from "react-icons/fa";

const Srty = () => {
  return (
    
    <div className="w-screen min-h-screen font-sans text-gray-800">

     
      <div className="sticky top-0 bg-white shadow z-50">
        <div className="flex justify-between items-center px-6 md:px-12 py-4">
          <h1 className="text-2xl font-bold text-teal-600 flex items-center gap-2">
            <FaPaintBrush /> Artora
          </h1>

          <div className="flex gap-6 font-medium">
            <Link to="/" className="hover:text-teal-600">Home</Link>
            <Link to="/jl" className="hover:text-teal-600">Journal</Link>
            <Link to="/shop" className="hover:text-teal-600">Shop</Link>
          </div>
        </div>
      </div>

      <div
        className="h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://static1.squarespace.com/static/641fb82515ba5e5899f28949/641fbd55dee9703e62696c28/6617031232e8d57a25eea86e/1727967518931/The+History+of+Handmade+Jewelry.jpeg?format=1500w')",
        }}
      >
        <div className=" rounded-xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            The Story Behind Handmade Jewelry
          </h2>
          <p className="text-gray-800 max-w-9xl">
            Where tradition, patience, and creativity come together
          </p>
        </div>
      </div>

    
      <section className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-sm text-teal-600 font-semibold mb-4">
          Category: Jewelry • Craftsmanship
        </p>

        <h3 className="text-2xl font-bold mb-6">
          More Than an Ornament
        </h3>

        <p className="text-gray-700 leading-relaxed mb-6">
          Handmade jewelry is not just an accessory—it is a story shaped by
          skilled hands, cultural heritage, and artistic passion. Each piece
          begins with a vision, inspired by nature, tradition, or personal
          expression.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          Unlike mass-produced jewelry, handmade pieces require patience and
          precision. Artisans carefully select raw materials such as metals,
          stones, beads, and natural elements, ensuring quality and uniqueness
          in every creation.
        </p>

        <h3 className="text-xl font-bold mt-10 mb-4">
          The Artisan’s Touch
        </h3>

        <p className="text-gray-700 leading-relaxed mb-6">
          From shaping metals to setting stones, every step is done manually.
          Minor imperfections are not flaws—they are marks of authenticity that
          make each piece one-of-a-kind.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          At Artora, we celebrate artisans who preserve traditional techniques
          while blending modern designs. Their craftsmanship reflects dedication,
          cultural identity, and respect for sustainable practices.
        </p>

        <h3 className="text-xl font-bold mt-10 mb-4">
          Why Handmade Jewelry Matters
        </h3>

        <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-8">
          <li>Each piece is unique and meaningful</li>
          <li>Supports local artisans and communities</li>
          <li>Ethically sourced materials</li>
          <li>Timeless designs with emotional value</li>
        </ul>

        <div className="text-center mt-12">
          <Link
            to="/collections"
            className="inline-block bg-teal-400  px-8 py-3 rounded-lg font-semibold hover:bg-teal-600"
          >
            Explore Handmade Jewelry
          </Link>
        </div>
      </section>

     
      <footer className="bg-gray-900 text-gray-300 py-10 text-center">
        <p className="text-xs text-gray-500">
          © 2025 Artora. All rights reserved.
        </p>
      </footer>

    </div>
  );
};

export default Srty;
