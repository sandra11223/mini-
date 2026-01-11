import React, { useState } from "react";

const Ordermanagement = () => {
  const [activeTab, setActiveTab] = useState("products");

  const products = [
    {
      name: "Handmade Candle",
      price: "₹899",
      stock: 24,
      image:
        "https://www.thesprucecrafts.com/thmb/lVZM86hF2MFKcpYdZZFPZZH6460=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/candlesfinal-5bbe5f3946e0fb0026fec582.jpg",
    },
    {
      name: "Handmade Clay Decor",
      price: "₹2,499",
      stock: 8,
      image:
        "https://i.ytimg.com/vi/DYO1MLHWd30/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDjLc_5qjX7fOVNaKjOTBkCXZbFiw",
    },
    {
      name: "Silver Pendant",
      price: "₹1,999",
      stock: 15,
      image:
        "https://assets.ajio.com/medias/sys_master/root/20240209/9sQ5/65c5e4e505ac7d77bb4a5038/-473Wx593H-6006806060-multi-MODEL.jpg",
    },
  ];

  const orders = [
    { id: "ORD001", customer: "Anu", amount: "₹899", status: "Delivered" },
    { id: "ORD002", customer: "Rahul", amount: "₹2,499", status: "Processing" },
    { id: "ORD003", customer: "Neha", amount: "₹1,999", status: "Cancelled" },
  ];

  return (
    <div className="w-screen h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <aside className="hidden md:flex w-64 bg-white shadow-lg p-6">
        <div className="w-full">
          <h2 className="text-2xl font-bold text-blue-600 mb-10">
            Artora Admin
          </h2>

          <nav className="space-y-4 text-gray-600">
            {["products", "orders", "analytics", "settings"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`block w-full text-left px-4 py-2 rounded transition
                  ${
                    activeTab === tab
                      ? "bg-blue-100 text-blue-600 font-semibold"
                      : "hover:bg-gray-100"
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* PRODUCTS */}
        {activeTab === "products" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Products</h1>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="rounded-lg h-44 w-full object-cover mb-3"
                  />

                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="text-sm text-gray-500">{p.price}</p>
                  <p className="text-xs text-gray-400">
                    Stock: {p.stock}
                  </p>

                  <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded hover:from-blue-600 hover:to-blue-800 transition">
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ORDERS */}
        {activeTab === "orders" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Orders</h1>
            <div className="bg-white rounded-xl shadow overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-3 text-left">Order ID</th>
                    <th className="p-3 text-left">Customer</th>
                    <th className="p-3 text-left">Amount</th>
                    <th className="p-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-t">
                      <td className="p-3">{o.id}</td>
                      <td className="p-3">{o.customer}</td>
                      <td className="p-3">{o.amount}</td>
                      <td className="p-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs
                            ${
                              o.status === "Delivered"
                                ? "bg-green-100 text-green-600"
                                : o.status === "Processing"
                                ? "bg-blue-100 text-blue-600"
                                : "bg-red-100 text-red-600"
                            }`}
                        >
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ANALYTICS */}
        {activeTab === "analytics" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Analytics</h1>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Total Sales", value: "₹1,20,000" },
                { title: "Orders", value: "320" },
                { title: "Customers", value: "210" },
                { title: "Revenue", value: "₹85,000" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-xl shadow"
                >
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h2 className="text-2xl font-bold mt-2">
                    {item.value}
                  </h2>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SETTINGS */}
        {activeTab === "settings" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Settings</h1>
            <div className="bg-white rounded-xl shadow p-6 max-w-xl">
              <div className="mb-4">
                <label className="text-sm text-gray-600">
                  Store Name
                </label>
                <input
                  className="w-full border rounded px-3 py-2 mt-1"
                  placeholder="Artora Handmade Store"
                />
              </div>

              <div className="mb-4">
                <label className="text-sm text-gray-600">
                  Admin Email
                </label>
                <input
                  className="w-full border rounded px-3 py-2 mt-1"
                  placeholder="admin@artora.com"
                />
              </div>

              <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded hover:from-blue-600 hover:to-blue-800 transition">
                Save Changes
              </button>
            </div>
          </>
        )}

        <p className="text-center text-xs text-gray-400 mt-10">
          © 2025 Artora Admin Panel
        </p>
      </main>
    </div>
  );
};

export default Ordermanagement;
