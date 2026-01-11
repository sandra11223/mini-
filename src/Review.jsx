import React from "react";
import { FaStar } from "react-icons/fa";

const Review = () => {
  const reviews = [
    {
      id: 1,
      name: "Ananya Sharma",
      product: "Handmade Clay Vase",
      rating: 5,
      comment: "Beautiful craftsmanship! The quality is amazing.",
      date: "12 Jan 2026",
      status: "Approved",
    },
    {
      id: 2,
      name: "Rahul Verma",
      product: "Wooden Wall Art",
      rating: 4,
      comment: "Very nice design, delivery was on time.",
      date: "10 Jan 2026",
      status: "Approved",
    },
    {
      id: 3,
      name: "Priya Singh",
      product: "Handcrafted Necklace",
      rating: 3,
      comment: "Product is good but packaging can be improved.",
      date: "08 Jan 2026",
      status: "Pending",
    },
    {
      id: 4,
      name: "Nidhi",
      product: "Handcrafted Earrings",
      rating: 4,
      comment:
        "Nice handmade work and elegant design. Expected better packaging.",
      date: "09 Jan 2026",
      status: "Pending",
    },
    {
      id: 5,
      name: "Milan Joy",
      product: "Hand-painted Ceramic Vase",
      rating: 5,
      comment:
        "Absolutely loved the colors and craftsmanship. The vase looks even better in person.",
      date: "16 Jan 2026",
      status: "Approved",
    },
  ];

  return (
    <div className="w-screen min-h-screen bg-[#f9f7f4] px-4 sm:px-6 lg:px-10 py-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Reviews & Feedback
      </h1>

      {/* Desktop / Tablet Table */}
      <div className="hidden md:block bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-emerald-600 text-white">
            <tr>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Product</th>
              <th className="px-6 py-3">Rating</th>
              <th className="px-6 py-3">Feedback</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {reviews.map((review) => (
              <tr
                key={review.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{review.name}</td>
                <td className="px-6 py-4">{review.product}</td>

                <td className="px-6 py-4 flex gap-1 text-yellow-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </td>

                <td className="px-6 py-4 text-gray-600 max-w-xs">
                  {review.comment}
                </td>

                <td className="px-6 py-4">{review.date}</td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      review.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {review.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="md:hidden space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white rounded-xl shadow p-4"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold text-gray-800">
                {review.name}
              </h2>
              <span
                className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  review.status === "Approved"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {review.status}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Product:</span>{" "}
              {review.product}
            </p>

            <div className="flex gap-1 text-yellow-500 mb-2">
              {[...Array(review.rating)].map((_, i) => (
                <FaStar key={i} size={14} />
              ))}
            </div>

            <p className="text-sm text-gray-600 mb-2">
              {review.comment}
            </p>

            <p className="text-xs text-gray-400">{review.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Review;
