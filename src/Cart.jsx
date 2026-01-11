import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaLeaf, FaHandHoldingHeart } from "react-icons/fa";

const Cart = () => {
  const [cart, setCart] = useState([
    {
      id: 1,
      name: "Crochet Tote Bag",
      price: 2499,
      qty: 1,
      category: "Handmade Bags",
      artisan: "Crafted by Rural Artisans",
      image:
        "https://i.pinimg.com/236x/ed/84/9a/ed849a2eb80a81d67b22a1adfa3a65f1.jpg",
    },
    {
      id: 2,
      name: "Handmade Harmony Gift Set",
      price: 350,
      qty: 2,
      category: "Gift Hampers",
      artisan: "Eco-friendly Handmade",
      image:
        "https://sindhidryfruits.live/cdn/shop/files/WhatsAppImage2025-12-22at1.14.17PM_1200x.jpg?v=17663956603",
    },
    {
      id: 3,
      name: "Hand-Glazed Ceramic Mug",
      price: 3900,
      qty: 1,
      category: "Home Decor",
      artisan: "Pottery Studio – Jaipur",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQktoxCpxoErte17TE6XohG82gg9CeJzduUJA&s",
    },
  ]);

  const shippingCost = 50;
  const tax = 48;

  const updateQty = (id, type) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty:
                type === "inc"
                  ? item.qty + 1
                  : item.qty > 1
                  ? item.qty - 1
                  : 1,
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const total = subtotal + shippingCost + tax;

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 font-sans overflow-x-hidden">
      {/* Header */}
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-3">
        🛒 Artora Cart
      </h1>
      <p className="text-center text-gray-500 mb-10">
        Supporting artisans • Sustainable • Handmade with love
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full px-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.length === 0 ? (
            <div className="bg-white p-10 rounded-xl text-center shadow">
              <p className="text-lg text-gray-600">
                Your cart is empty 🧺
              </p>
              <Link
                to="/shop"
                className="inline-block mt-6 bg-blue text-white px-6 py-3 rounded-lg"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row bg-white p-6 rounded-xl shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full md:w-32 h-32 rounded-lg object-cover"
                />

                <div className="flex-1 md:ml-6 mt-4 md:mt-0">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Category: {item.category}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-green-600 mt-1">
                    <FaLeaf />
                    <span>{item.artisan}</span>
                  </div>

                  <p className="mt-2 text-gray-700 font-medium">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => updateQty(item.id, "dec")}
                      className="px-3 py-1 bg-gray-200 rounded-md"
                    >
                      −
                    </button>
                    <span className="font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, "inc")}
                      className="px-3 py-1 bg-gray-200 rounded-md"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-4 text-red-500 hover:text-red-600"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                <div className="mt-4 md:mt-0 font-semibold text-gray-800">
                  ₹{item.price * item.qty}
                </div>
              </div>
            ))
          )}

          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm text-red-500 underline"
            >
              Clear Cart
            </button>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6 h-fit">
          <h2 className="text-xl font-bold mb-6 text-gray-800">
            Order Summary
          </h2>

          <div className="space-y-3 text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shippingCost}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>₹{tax}</span>
            </div>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg text-gray-800">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          {/* Proceed to Checkout */}
          <Link
  to="/ch"
  className="block w-full text-center mt-6 px-8 py-3 rounded-xl text-lg font-semibold
             bg-sky-200/40 backdrop-blur-md border border-sky-300/40
             text-sky-900 hover:bg-sky-200/60 transition shadow-lg"
>
  Proceed to Checkout
</Link>


          {/* Promo Code */}
          <div className="mt-6">
            <label className="block text-sm text-gray-600 mb-2">
              Promo Code
            </label>
            <div className="flex">
              <input
                type="text"
                placeholder="ARTORA10"
                className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 outline-none"
              />
              <button className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-5 py-2 rounded-r-md font-semibold hover:from-blue-600 hover:to-blue-800 transition">
                Apply
              </button>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
            <FaHandHoldingHeart />
            <span>Every purchase supports local artisans</span>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-gray-500 mt-14">
        © 2025 Artora • Handmade • Ethical • Sustainable
      </p>
    </div>
  );
};

export default Cart;
