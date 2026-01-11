import React from "react";

const Productmanagement = () => {
  const products = [
    {
      id: 1,
      name: "Artisanal Wooden Bird Sculpture",
      category: "Home Decor",
      price: "$85.00",
      stock: 12,
      status: "Active",
      image:
        "https://thumbs.dreamstime.com/b/handmade-wood-carving-sparrow-detailed-accurate-bird-sculpture-wooden-bird-perched-intricately-carved-wooden-294655512.jpg",
    },
    {
      id: 2,
      name: "Hand-made Rings",
      category: "Jewellery",
      price: "$45.50",
      stock: 25,
      status: "Active",
      image:
        "https://johngarlandtaylor.com/cdn/shop/files/Knot_ring_and_bramble_rings.jpg?v=1762181551&width=1149",
    },
    {
      id: 3,
      name: "Unique Glazed Ceramic Mug",
      category: "Kitchenware",
      price: "$22.00",
      stock: 8,
      status: "Draft",
      image:
        "https://unravelindia.com/media/catalog/product/cache/39734dff97015c822d21b6c97d50f7e8/h/w/hwcr0347.jpeg",
    },
    {
      id: 4,
      name: "Earrings",
      category: "Jewellery",
      price: "$38.75",
      stock: 18,
      status: "Active",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8hf1qLlWKnFMEQJI-zFPc933l4IVuylslPw&s",
    },
    {
      id: 5,
      name: "Watercolor Greeting Card Set",
      category: "Stationery",
      price: "$15.00",
      stock: 50,
      status: "Active",
      image:
        "https://i.etsystatic.com/6990403/r/il/727c10/1102241790/il_570xN.1102241790_dj3x.jpg",
    },
    {
      id: 6,
      name: "Bracelet",
      category: "Accessories",
      price: "$60.00",
      stock: 7,
      status: "Archived",
      image:
        "https://sometimes-homemade.com/wp-content/uploads/2013/11/bead-bracelet-brown-gold.jpg",
    },
  ];

  const statusStyle = (status) => {
    if (status === "Active") return "bg-emerald-100 text-emerald-700";
    if (status === "Draft") return "bg-gray-200 text-gray-600";
    return "bg-red-100 text-red-600";
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gray-100 overflow-hidden">

      <header className="h-16 bg-white shadow flex items-center justify-between px-6">
        <h1 className="text-xl font-semibold text-gray-700">
          Product Management
        </h1>
        <button className="bg-blue-600  px-4 py-2 rounded hover:bg-blue-700">
          + Add Product
        </button>
      </header>

     
      <main className="flex-1 overflow-auto p-6">

      
        <div className="bg-white p-4 rounded shadow flex justify-between items-center mb-4">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search products..."
              className="border px-3 py-2 rounded w-64"
            />
           <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded transition hover:from-blue-600 hover:to-blue-800">
Filter
</button><br></br>
          </div>
          <button className="mt-4 w-full bg-gradient-to-r from-gray-300 via-gray-200 to-gray-400 text-gray-900 py-2 rounded-full font-semibold hover:from-gray-400 hover:to-gray-500 transition">
  Explore Data
</button>

        </div>

        
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Image</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.category}</td>
                  <td className="p-3">{p.price}</td>
                  <td className="p-3">{p.stock}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${statusStyle(
                        p.status
                      )}`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="p-3 cursor-pointer">⋮</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* PAGINATION */}
          <div className="flex justify-between items-center p-4 text-sm text-gray-500">
            <span>Showing 1–6 of 6</span>
            <div className="flex gap-2">
              <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded transition hover:from-blue-600 hover:to-blue-800">
Prev
</button>
              <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded transition hover:from-blue-600 hover:to-blue-800">
1
</button>
<button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded transition hover:from-blue-600 hover:to-blue-800">
2
</button>
              <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded transition hover:from-blue-600 hover:to-blue-800">
Next
</button>
            </div>
          </div>
        </div>
      </main>

     
      <footer className="h-10 bg-white border-t flex items-center justify-center text-xs text-gray-500">
        © 2025 Artora. All rights reserved.
      </footer>
    </div>
  );
};

export default Productmanagement;
