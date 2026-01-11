import React, { useState } from "react";
import { FaPaintBrush } from "react-icons/fa";

const Shop = () => {
  const productsData = [
    {
      name: "Hand-Painted Ceramic Mug",
      price: 1999,
      img: "https://craftribal.com/cdn/shop/files/27_c2c35dd3-5615-4ccd-a713-8c9a1abbaa94.jpg?v=1739611676",
      category: "Ceramics",
      material: "Ceramic",
      tag: "Sale",
    },
    {
      name: "Sculpted Wooden Art",
      price: 3499,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA2xqTK8xdoEcbUjH1X7eGZMPkAtG8JNNcZQ&s",
      category: "Woodcraft",
      material: "Wood",
    },
    {
      name: "Canvas Painting",
      price: 2299,
      img: "https://ii1.pepperfry.com/media/catalog/product/m/u/1100x1210/multicolour--bbuddhadeep-meditation--framed-original-handmade-painting-on-canvas-by-gallery99-multic-uo1ccf.jpg",
      category: "Painting",
      material: "Canvas",
      tag: "New",
    },
    {
      name: "Hand-Blown Glass Vase",
      price: 4999,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4exxQQfvG5E7ep6c7WJnpHvOinUNeq1Sm3w&s",
      category: "Glass",
      material: "Glass",
    },
    {
      name: "Handmade Candles",
      price: 2799,
      img: "https://i.ebayimg.com/images/g/7NMAAOSw4QdkRlzJ/s-l1200.jpg",
      category: "Decor",
      material: "Wax",
    },
    {
      name: "Handwoven Basket",
      price: 1499,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBuDExxzAd9WxNWhW_WbdTghfQD8DB2PRrhw&s",
      category: "Woodcraft",
      material: "Wood",
    },
    {
      name: "Silver Filigree Earrings",
      price: 2999,
      img: "https://silverlinings.in/cdn/shop/products/Silver_Filigree_Earrings_ER177_2.jpg?v=1757269058",
      category: "Jewelry",
      material: "Metal",
    },
    {
      name: "Pottery Serving Bowl",
      price: 3299,
      img: "https://m.media-amazon.com/images/I/81wqT+0pAhL._AC_UF894,1000_QL80_.jpg",
      category: "Ceramics",
      material: "Ceramic",
    },
  ];

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [priceRange, setPriceRange] = useState(5000);
  const [categoryFilter, setCategoryFilter] = useState([]);
  const [materialFilter, setMaterialFilter] = useState([]);

  const handleCheckbox = (value, state, setState) => {
    setState(
      state.includes(value)
        ? state.filter((v) => v !== value)
        : [...state, value]
    );
  };

  let filteredProducts = productsData
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => p.price <= priceRange)
    .filter((p) =>
      categoryFilter.length ? categoryFilter.includes(p.category) : true
    )
    .filter((p) =>
      materialFilter.length ? materialFilter.includes(p.material) : true
    );

  if (sort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }
  if (sort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="w-screen min-h-screen bg-gray-50 overflow-x-hidden">

      {/* HEADER */}
      <header className="bg-white border-b px-10 py-6 flex flex-col md:flex-row md:justify-between gap-4">
        <h1 className="text-2xl font-bold text-teal-600 flex items-center gap-2">
          <FaPaintBrush /> Artora
        </h1>

        <div className="flex gap-4 flex-wrap">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-4 py-2 rounded-md w-64"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border px-3 py-2 rounded-md"
          >
            <option value="relevance">Relevance</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </header>

   
      <main className="px-10 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

       
        <aside className="bg-white p-6 rounded-xl shadow-sm h-fit">
          <h2 className="font-semibold text-lg mb-4">Filters</h2>

          <div className="mb-6">
            <h4 className="font-medium mb-2">Category</h4>
            {["Ceramics", "Woodcraft", "Jewelry", "Glass", "Decor"].map((c) => (
              <label key={c} className="block text-sm">
                <input
                  type="checkbox"
                  className="mr-2"
                  onChange={() =>
                    handleCheckbox(c, categoryFilter, setCategoryFilter)
                  }
                />
                {c}
              </label>
            ))}
          </div>

          <div className="mb-6">
            <h4 className="font-medium mb-2">Material</h4>
            {["Wood", "Ceramic", "Metal", "Glass"].map((m) => (
              <label key={m} className="block text-sm">
                <input
                  type="checkbox"
                  className="mr-2"
                  onChange={() =>
                    handleCheckbox(m, materialFilter, setMaterialFilter)
                  }
                />
                {m}
              </label>
            ))}
          </div>

          <div>
            <h4 className="font-medium mb-2">Price</h4>
            <input
              type="range"
              min="0"
              max="5000"
              step="500"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full"
            />
            <p className="text-sm text-gray-500 mt-1">Up to ₹{priceRange}</p>
          </div>
        </aside>

      
        <section className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((item, i) => (
            <div key={i} className="bg-white rounded-xl shadow hover:shadow-lg transition">
              <div className="relative">
                {item.tag && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    {item.tag}
                  </span>
                )}
                <img src={item.img} alt={item.name} className="h-48 w-full object-cover rounded-t-xl" />
              </div>
              <div className="p-4">
                <h4 className="text-sm font-medium">{item.name}</h4>
                <p className="text-teal-600 font-semibold">₹{item.price}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 text-center py-8 text-sm">
        © 2025 Artora. Handmade with love.
      </footer>
    </div>
  );
};

export default Shop;
