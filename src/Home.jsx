// import React from "react";
// import { Link } from "react-router-dom";

// const Home = () => {
//   return (
//     <div className="font-sans">
//       {/* Navbar */}
//       <header className="flex justify-between items-center px-10 py-4 shadow-sm bg-white">
//         <h1 className="text-2xl font-bold text-teal-600">Artora</h1>
//         <nav className="flex gap-6 text-gray-700">
//           <Link to="/">Home</Link>
//           <Link to="/shop">Shop</Link>
//           <Link to="/collections">Collections</Link>
//           <Link to="/contact">Contact</Link>
//           <Link to="/login">Login</Link>
//         </nav>
//       </header>

//       {/* Hero Section */}
//       <section
//         className="h-[400px] bg-cover bg-center flex items-center justify-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1523906834658-6e24ef2386f9')",
//         }}
//       >
//         <div className="bg-white/80 p-8 rounded-lg text-center">
//           <h2 className="text-3xl font-bold mb-3">
//             Discover Unique Handcrafted Treasures
//           </h2>
//           <p className="text-gray-600 mb-4">
//             Handmade products crafted with love and tradition
//           </p>
//           <Link
//             to="/shop"
//             className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700"
//           >
//             Shop Now
//           </Link>
//         </div>
//       </section>

//       {/* Featured Collections */}
//       <section className="px-10 py-12">
//         <h3 className="text-xl font-semibold mb-6">Featured Collections</h3>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {[
//             "Handmade Jewelry",
//             "Artisan Home Decor",
//             "Leather Crafts",
//             "Textile Creations",
//           ].map((item, index) => (
//             <div
//               key={index}
//               className="border rounded-lg p-4 text-center hover:shadow-md"
//             >
//               <img
//                 src="https://via.placeholder.com/200"
//                 alt={item}
//                 className="mx-auto mb-3"
//               />
//               <h4 className="font-medium">{item}</h4>
//               <Link
//                 to="/shop"
//                 className="text-teal-600 text-sm mt-2 inline-block"
//               >
//                 View Collection
//               </Link>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Products */}
//       <section className="px-10 py-12 bg-gray-50">
//         <h3 className="text-xl font-semibold mb-6">Curated Just for You</h3>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {[1, 2, 3, 4].map((item) => (
//             <div
//               key={item}
//               className="border rounded-lg p-4 bg-white hover:shadow-md"
//             >
//               <img
//                 src="https://via.placeholder.com/250"
//                 alt="product"
//                 className="mb-3"
//               />
//               <h4 className="font-medium">Handmade Product</h4>
//               <p className="text-teal-600 font-semibold">₹999</p>
//               <button className="mt-2 text-sm text-white bg-teal-600 px-4 py-1 rounded">
//                 View Product
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-white px-10 py-6 border-t mt-10">
//         <div className="flex justify-between text-sm text-gray-600">
//           <p>© 2025 Artora. All rights reserved.</p>
//           <div className="flex gap-4">
//             <Link to="/about">About</Link>
//             <Link to="/terms">Terms</Link>
//             <Link to="/privacy">Privacy</Link>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;