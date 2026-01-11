import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

/* ---------- Icons ---------- */
const IconDashboard = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M3 13h8V3H3v10zM13 21h8V11h-8v10zM13 3h8v6h-8V3zM3 21h8v-6H3v6z" />
  </svg>
);

const IconProducts = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" />
  </svg>
);

const IconOrders = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M3 7h18M5 7l1 12h12l1-12" />
  </svg>
);

const IconAnalytics = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M3 3v18h18" />
    <path d="M18 17V9M13 17V5M8 17v-3" />
  </svg>
);

const IconPayments = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M2 10h20M6 15h2M10 15h4" />
  </svg>
);

/* ---------- Dashboard ---------- */
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* ---------- Data ---------- */
  const products = [
    { id: 1, name: "Handmade Soy Candle", price: "₹899", stock: 42 },
    { id: 2, name: "Handmade Gifts", price: "₹1,299", stock: 18 },
    { id: 3, name: "Clay Home Decor", price: "₹2,499", stock: 9 },
  ];

  const orders = [
    { id: "#ORD101", customer: "Nidhi", amount: "₹1,299", status: "Delivered" },
    { id: "#ORD102", customer: "Rahul", amount: "₹899", status: "Pending" },
    { id: "#ORD103", customer: "Karthika", amount: "₹2,499", status: "Shipped" },
  ];

  const payments = [
    { id: 1, orderId: "#ART101", customer: "Ananya", amount: 2499, method: "GPay", status: "Completed" },
    { id: 2, orderId: "#ART102", customer: "Rahul", amount: 3899, method: "UPI", status: "Completed" },
    { id: 3, orderId: "#ART103", customer: "Priya", amount: 1599, method: "COD", status: "Pending" },
  ];

  const totalRevenue = payments
    .filter(p => p.status === "Completed")
    .reduce((sum, p) => sum + p.amount, 0);

  const ordersChart = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{ label: "Orders", data: [120, 190, 150, 220, 260, 300], backgroundColor: "#10b981" }],
  };

  const categoryChart = {
    labels: ["Candles", "Decor", "Jewelry", "Gifts"],
    datasets: [{ data: [35, 25, 20, 20], backgroundColor: ["#10b981", "#60a5fa", "#fbbf24", "#34d399"] }],
  };

  return (
    <div className="w-full h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className={`fixed md:static w-64 h-full bg-white shadow p-6 z-50
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <h2 className="text-2xl font-bold text-emerald-600 mb-8">Artora</h2>

        <nav className="space-y-4">
          {[
            ["dashboard", "Dashboard", <IconDashboard />],
            ["products", "Products", <IconProducts />],
            ["orders", "Orders", <IconOrders />],
            ["analytics", "Analytics", <IconAnalytics />],
            ["payments", "Payments & Revenue", <IconPayments />],
          ].map(([key, label, icon]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-3 w-full ${
                activeTab === key ? "text-emerald-600 font-semibold" : "text-gray-500"
              }`}
            >
              {icon} {label}
            </button>
          ))}

          <Link to="/" className="block text-red-500 mt-6">Back to Store</Link>
        </nav>
      </aside>

      {/* Mobile menu */}
      <button
        className="md:hidden fixed top-4 left-4 bg-emerald-600 text-white px-3 py-2 rounded z-50"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>

      {/* Main */}
      <main className="flex-1 p-6 overflow-y-auto">
        {activeTab === "dashboard" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Dashboard Overview</h1>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded shadow">
                <Bar data={ordersChart} />
              </div>
              <div className="bg-white p-6 rounded shadow">
                <Pie data={categoryChart} />
              </div>
            </div>
          </>
        )}

        {activeTab === "products" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Products</h1>
            <div className="bg-white rounded shadow overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr><th className="p-3">Name</th><th className="p-3">Price</th><th className="p-3">Stock</th></tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id} className="border-t">
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">{p.price}</td>
                      <td className="p-3">{p.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Orders</h1>
            <div className="bg-white rounded shadow overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} className="border-t">
                      <td className="p-3">{o.id}</td>
                      <td className="p-3">{o.customer}</td>
                      <td className="p-3">{o.amount}</td>
                      <td className="p-3">{o.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "analytics" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Analytics</h1>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded shadow">
                <Bar data={ordersChart} />
              </div>
              <div className="bg-white p-6 rounded shadow">
                <Pie data={categoryChart} />
              </div>
            </div>
          </>
        )}

        {activeTab === "payments" && (
          <>
            <h1 className="text-2xl font-semibold mb-6">Payments & Revenue</h1>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white p-5 rounded shadow">
                <p>Total Revenue</p>
                <h2 className="text-xl font-bold text-emerald-600">₹{totalRevenue}</h2>
              </div>
              <div className="bg-white p-5 rounded shadow">
                <p>Completed</p>
                <h2 className="text-xl font-bold">{payments.filter(p => p.status === "Completed").length}</h2>
              </div>
              <div className="bg-white p-5 rounded shadow">
                <p>Pending</p>
                <h2 className="text-xl font-bold">{payments.filter(p => p.status === "Pending").length}</h2>
              </div>
            </div>

            <div className="bg-white rounded shadow overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Method</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.id} className="border-t">
                      <td className="p-3">{p.orderId}</td>
                      <td className="p-3">{p.customer}</td>
                      <td className="p-3">{p.method}</td>
                      <td className="p-3">₹{p.amount}</td>
                      <td className="p-3">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <p className="text-center text-xs text-gray-400 mt-10">
          © 2025 Artora Admin Dashboard
        </p>
      </main>
    </div>
  );
};

export default Dashboard;
