// import React from "react";
// import heroImg from "../assets/art.avif";

// const Homee = () => {
//   return (
//     <div className="bg-gray-50 min-h-screen">

//       {/* HEADER */}
//       <header className="bg-white shadow-sm">
//         <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
//           <h1 className="text-2xl font-bold text-teal-600">ARTORA</h1>

//           <nav className="space-x-6 text-gray-700">
//             <a className="hover:text-teal-600 cursor-pointer">Home</a>
//             <a className="hover:text-teal-600 cursor-pointer">Collections</a>
//             <a className="hover:text-teal-600 cursor-pointer">Shop</a>
//             <a className="hover:text-teal-600 cursor-pointer">Contact</a>
//           </nav>
//         </div>
//       </header>

//       {/* HERO SECTION */}
//       <div className="max-w-7xl mx-auto px-6 mt-8">
//         <div className="relative rounded-2xl overflow-hidden shadow-lg">
//           <div
//             className="h-[380px] bg-cover bg-center"
//             style={{ backgroundImage: `url(${heroImg})` }}
//           >
//             <div className="absolute inset-0 bg-black/40 flex items-center">
//               <div className="text-white px-10 max-w-xl">
//                 <h2 className="text-4xl font-bold mb-4">
//                   Handmade Stories, Crafted with Love
//                 </h2>
//                 <p className="text-gray-200 mb-6">
//                   Explore a curated collection of artisanal goods made by
//                   independent creators.
//                 </p>
//                 <button className="bg-black px-6 py-3 rounded-lg font-semibold">
//                   Explore Collection
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* SEARCH */}
//       <div className="max-w-3xl mx-auto mt-10 px-6">
//         <input
//           type="text"
//           placeholder="Search handmade items, decor, gifts..."
//           className="w-full px-5 py-3 rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
//         />
//       </div>

//       {/* FEATURED COLLECTIONS */}
//       <section className="max-w-7xl mx-auto px-6 mt-16">
//         <h3 className="text-2xl font-semibold text-center mb-10">
//           Featured Collections
//         </h3>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {[
//             "Handcrafted Jewelry",
//             "Artisan Home Decor",
//             "Leather & Journals",
//             "Textile Creations",
//           ].map((item, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition"
//             >
//               <div className="h-28 bg-gray-200 rounded-lg mb-4"></div>
//               <h4 className="font-semibold mb-2">{item}</h4>
//               <button className="text-teal-600 font-medium hover:underline">
//                 View Collection
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* PRODUCTS */}
//       <div className="max-w-7xl mx-auto px-6 mt-20">
//         <h3 className="text-2xl font-semibold text-center mb-10">
//           Curated Just for You
//         </h3>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {[1, 2, 3, 4].map((item) => (
//             <div
//               key={item}
//               className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
//             >
//               <div className="h-40 bg-gray-200"></div>
//               <div className="p-4">
//                 <h4 className="font-semibold">Handmade Product</h4>
//                 <p className="text-sm text-gray-500">
//                   Crafted by local artisans
//                 </p>
//                 <p className="text-teal-600 font-bold mt-2">₹1,299</p>
//                 <button className="mt-4 w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700">
//                   View Product
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* FOOTER */}
//       <footer className="bg-white mt-20 border-t">
//         <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-600">
//           <div>
//             <h4 className="font-semibold text-gray-800 mb-3">ARTORA</h4>
//             <p>A marketplace for unique handmade products.</p>
//           </div>

//           <div>
//             <h4 className="font-semibold text-gray-800 mb-3">Shop</h4>
//             <p>All Products</p>
//             <p>New Arrivals</p>
//             <p>Best Sellers</p>
//           </div>

//           <div>
//             <h4 className="font-semibold text-gray-800 mb-3">Help</h4>
//             <p>Contact Us</p>
//             <p>FAQs</p>
//             <p>Shipping</p>
//           </div>

//           <div>
//             <h4 className="font-semibold text-gray-800 mb-3">Company</h4>
//             <p>About Us</p>
//             <p>Terms & Conditions</p>
//             <p>Privacy Policy</p>
//           </div>
//         </div>

//         <div className="text-center py-4 text-xs text-gray-500">
//           © 2025 ARTORA. All rights reserved.
//         </div>
//       </footer>

//     </div>
//   );
// };

// export default Homee;
