import React from "react";
import { FaRupeeSign, FaCheckCircle, FaClock, FaShoppingBag } from "react-icons/fa";

const Payments = () => {
  const payments = [
  {
    id: 1,
    customer: "Ananya Sharma",
    orderId: "#ART101",
    amount: 2499,
    method: "UPI",
    date: "12 Jan 2026",
    status: "Completed",
  },
  {
    id: 2,
    customer: "Rahul Verma",
    orderId: "#ART102",
    amount: 3899,
    method: "GPay",
    date: "10 Jan 2026",
    status: "Completed",
  },
  {
    id: 3,
    customer: "Priya Singh",
    orderId: "#ART103",
    amount: 1599,
    method: "COD",
    date: "08 Jan 2026",
    status: "Pending",
  },
  {
    id: 4,
    customer: "Nidhi",
    orderId: "#ART104",
    amount: 2199,
    method: "UPI",
    date: "09 Jan 2026",
    status: "Pending",
  },
];


  const totalRevenue = payments
    .filter((p) => p.status === "Completed")
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="w-screen min-h-screen bg-[#f9f7f4] px-4 sm:px-6 lg:px-10 py-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Payments & Revenue
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
          <FaRupeeSign className="text-emerald-600 text-3xl" />
          <div>
            <p className="text-sm text-gray-500">Total Revenue</p>
            <h2 className="text-xl font-bold">₹{totalRevenue}</h2>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
          <FaShoppingBag className="text-blue-600 text-3xl" />
          <div>
            <p className="text-sm text-gray-500">Total Orders</p>
            <h2 className="text-xl font-bold">{payments.length}</h2>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
          <FaCheckCircle className="text-green-600 text-3xl" />
          <div>
            <p className="text-sm text-gray-500">Completed</p>
            <h2 className="text-xl font-bold">
              {payments.filter((p) => p.status === "Completed").length}
            </h2>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
          <FaClock className="text-yellow-600 text-3xl" />
          <div>
            <p className="text-sm text-gray-500">Pending</p>
            <h2 className="text-xl font-bold">
              {payments.filter((p) => p.status === "Pending").length}
            </h2>
          </div>
        </div>
      </div>

    
      <div className="hidden md:block bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-emerald-600 text-white">
            <tr>
              <th className="px-6 py-3">Order ID</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Method</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((pay) => (
              <tr
                key={pay.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{pay.orderId}</td>
                <td className="px-6 py-4">{pay.customer}</td>
                <td className="px-6 py-4">₹{pay.amount}</td>
                <td className="px-6 py-4">{pay.method}</td>
                <td className="px-6 py-4">{pay.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      pay.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                    {pay.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     
      <div className="md:hidden space-y-4">
        {payments.map((pay) => (
          <div key={pay.id} className="bg-white rounded-xl shadow p-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold">{pay.orderId}</h2>
              <span
                className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  pay.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {pay.status}
              </span>
            </div>

            <p className="text-sm text-gray-600">Customer: {pay.customer}</p>
            <p className="text-sm text-gray-600">Amount: ₹{pay.amount}</p>
            <p className="text-sm text-gray-600">Method: {pay.method}</p>
            <p className="text-xs text-gray-400 mt-1">{pay.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Payments;
