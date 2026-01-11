import React from "react";
import { Link } from "react-router-dom";
import { FaPaintBrush } from "react-icons/fa";
import { FaHome, FaStore, FaBookOpen, FaPhoneAlt } from "react-icons/fa";


const Journal = () => {
  return (
    <div className="w-screen min-h-screen font-sans text-gray-800">
      <div className="sticky top-0 bg-white shadow z-50">
        <div className="flex justify-between items-center px-6 md:px-12 py-4">
          <h1 className="text-2xl font-bold text-teal-600 flex items-center gap-2">
            <FaPaintBrush/> Artora
          </h1>

          <div className="flex gap-6 font-medium">
  <Link to="/" className="flex items-center gap-2 hover:text-teal-600">
    <FaHome /> Home
  </Link>

  <Link to="/shop" className="flex items-center gap-2 hover:text-teal-600">
    <FaStore /> Shop
  </Link>

  <Link
    to="/journal"
    className="flex items-center gap-2 text-teal-600 font-semibold"
  >
    <FaBookOpen /> Journal
  </Link>

  <Link to="/contact" className="flex items-center gap-2 hover:text-teal-600">
    <FaPhoneAlt /> Contact
  </Link>
</div>

        </div>
      </div>
      
      <div className="bg-teal-600 text-white text-center py-20 px-6">
        <h2 className="text-4xl font-bold mb-4">Artora Journal</h2>
        <p className="max-w-2xl mx-auto text-teal-100">
          Stories, inspirations, and behind-the-scenes of handmade craftsmanship
        </p>
      </div>

      
      <section className="px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {[
            {
              title: "The Story Behind Handmade Jewelry",
              category: "Jewelry",
              img: "https://blog.kundanmalajewels.com/wp-content/uploads/2024/07/Jewelry-business2-1024x576-1.webp",
              desc: "Discover how artisans transform raw materials into beautiful handmade jewelry.",
            },
            {
              title: "Sustainable Home Decor Trends",
              category: "Home Decor",
              img: "https://www.craftedbeds.co.uk/cdn/shop/articles/HR0.jpg?v=1657995420",
              desc: "Explore eco-friendly and ethical home decor ideas crafted by artisans.",
            },
            {
              title: "Art of Hand-Painted Ceramics",
              category: "Ceramics",
              img: "https://media.istockphoto.com/id/1316394363/photo/handmade-tile-ceramic-painting-lesson.jpg?s=612x612&w=0&k=20&c=vJ7mF87d_PGYmhWlbN4tTvNN6oCCWtXptDcC3n6FJV0=",
              desc: "A closer look at traditional ceramic painting techniques and patterns.",
            },
            {
              title: "Textile Craft: Weaving Stories",
              category: "Textiles",
              img: "https://www.gartexindia.com/wp-content/uploads/2023/12/Untitled-design-4.jpg",
              desc: "How textile artisans keep heritage weaving traditions alive.",
            },
            {
              title: "Natural Skincare: From Earth to Skin",
              category: "Skincare",
              img: "https://vibrantskinbar.com/wp-content/uploads/best-natural-skin-care-routine.jpg",
              desc: "Why handmade skincare products are better for you and the planet.",
            },
            {
              title: "Supporting Local Artisans",
              category: "Community",
              img: "https://urbannaturale.com/wp-content/uploads/2020/11/craft-800-x-533px-.jpg",
              desc: "How Artora empowers local artisans through fair trade practices.",
            },
          ].map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden" >
              <img
                src={post.img}
                alt={post.title}
                className="h-48 w-full object-cover" />

              <div className="p-6">
                <span className="text-xs text-teal-600 font-semibold uppercase">
                  {post.category}
                </span>
                <h3 className="text-lg font-bold mt-2 mb-3">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {post.desc}
                </p>
        {index === 0 ? (
        <Link
          to="/st"
          className="text-teal-600 font-semibold text-sm hover:underline">
          Read More →
        </Link>
     ) : (
      <button className="text-teal-600 font-semibold text-sm hover:underline">
         Read More →
      </button>
     )}

              </div>
            </div>
          ))}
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

export default Journal;
