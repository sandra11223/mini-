import React from "react";

const Order = () => {
  const orders = [
    { id: "ART-101", date: "12 Dec 2023", total: "₹1,200", status: "Delivered", items: "Handmade Candle Set" },
    { id: "ART-102", date: "20 Dec 2023", total: "₹850", status: "Delivered", items: "Handmade Soap Bars" },
    { id: "ART-103", date: "02 Jan 2024", total: "₹1,500", status: "Shipped", items: "Handmade Clay Pot" },
    { id: "ART-104", date: "10 Jan 2024", total: "₹950", status: "Pending", items: "Handmade Greeting Cards" },
    { id: "ART-105", date: "18 Jan 2024", total: "₹2,100", status: "Delivered", items: "Handmade Jute Bag" },
    { id: "ART-106", date: "25 Jan 2024", total: "₹700", status: "Delivered", items: "Handmade Keychains" },
    { id: "ART-107", date: "01 Feb 2024", total: "₹1,300", status: "Shipped", items: "Handmade Dream Catcher" },
    { id: "ART-108", date: "08 Feb 2024", total: "₹1,750", status: "Delivered", items: "Handmade Fabric Cushion Cover" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <div className="bg-white shadow-sm px-4 sm:px-10 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-emerald-600">Artora</h1>
        <nav className="flex flex-wrap justify-center gap-4 text-gray-600 text-sm">
          <a href="/profile">Home</a>
          <a href="/shop">Shop</a>
          <a href="/product">Collections</a>
          <a href="/contact">Account</a>
        </nav>
      </div>

      
      <div className="flex flex-col md:flex-row flex-1 px-4 sm:px-10 py-8 gap-8">
       
        <div className="w-full md:w-64 bg-white rounded-xl shadow p-6 h-fit">
          <h3 className="font-semibold mb-4 text-gray-700">My Account</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-2 text-emerald-600 font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 11h14l-1.5 9h-11L5 11z" />
              </svg>
              My Orders
            </li>
            <li className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5s-3 1.343-3 3 1.343 3 3 3z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22s8-4.5 8-11a8 8 0 10-16 0c0 6.5 8 11 8 11z" />
              </svg>
              Saved Addresses
            </li>
            <li className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A9 9 0 1118.879 17.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Profile Settings
            </li>
            <li className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 11-4 0v-1m0-8V7a2 2 0 114 0v1" />
              </svg>
              Logout
            </li>
          </ul>
        </div>

        {/* Order History */}
        <main className="flex-1">
          <h2 className="text-xl font-semibold mb-6">Order History</h2>
          <div className="space-y-5">
            {orders.map((order, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-sm text-gray-500 mt-2">Items</p>
                  <p className="text-gray-700">{order.items}</p>
                  <p className="text-sm text-gray-500 mt-2">Ordered on {order.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{order.total}</p>
                  <span
                    className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.status}
                  </span>
                  <div className="mt-4">
                    <button className="text-sm text-emerald-600 hover:underline">View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-600">
          <div>
            <h3 className="text-lg font-bold text-emerald-600">Artora</h3>
            <p className="mt-2">Crafted with love by artisans.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Shop</h4>
            <p>All Products</p>
            <p>New Arrivals</p>
            <p>Best Sellers</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Help</h4>
            <p>Contact Us</p>
            <p>FAQ</p>
            <p>Shipping</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Stay Connected</h4>
            <input type="email" placeholder="Your email" className="border rounded px-3 py-2 w-full mb-2" />
            <button className="bg-gradient-to-r from-red-500 to-red-700 text-white px-6 py-2 rounded hover:from-red-600 hover:to-red-800 transition">
              Subscribe
            </button>
          </div>
        </div>
        <div className="text-center text-xs text-gray-400 py-4">© 2025 Artora. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default Order;