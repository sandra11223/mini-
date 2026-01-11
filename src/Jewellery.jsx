import React from "react";
import { Link } from "react-router-dom";

const Jewellery = () => {
  const jewellery = [
    {
      id: 1,
      name: "Handcrafted Silver Pendant",
      price: "₹2,499",
      image:
        "https://i.etsystatic.com/25844886/r/il/cc6501/5471228419/il_570xN.5471228419_rshl.jpg",
    },
    {
      id: 2,
      name: "Beaded Boho Necklace",
      price: "₹1,899",
      image:
        "https://m.media-amazon.com/images/I/71np8jgmBHL._UF894,1000_QL80_.jpg",
    },
    {
      id: 3,
      name: "Oxidized Jhumka Earrings",
      price: "₹1,299",
      image:
        "https://img.cdnx.in/372005/HQ-004-1723445170945.jpeg?width=600&format=webp",
    },
    {
      id: 4,
      name: "Handmade Pearl Bracelet",
      price: "₹1,599",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPpJdJP4TOeoV8BJR64U6pDD4kc6f3jmocCw&s",
    },
    {
      id: 5,
      name: "Terracotta Statement Necklace",
      price: "₹2,199",
      image:
        "https://jumkey.com/cdn/shop/files/DSC_0661copy-1.jpg?v=1752931902",
    },
    {
      id: 6,
      name: "Tribal Silver Ring",
      price: "₹1,099",
      image:
        "https://imagescdn.jaypore.com/img/app/product/3/39577998-22634326.jpg?w=500&auto=format",
    },
  ];
    

  return (
    <div className="w-screen min-h-screen bg-gray-50 flex flex-col">
      
      
      <div className="text-center py-10 px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Handmade Jewellery Collection
        </h1>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Explore exclusive handcrafted jewellery made by skilled artisans at Artora.
        </p>
      </div>

    
      <div className="flex-grow px-6 md:px-12 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {jewellery.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden flex flex-col"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-72 object-cover"
              />

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-sky-600 font-bold mt-1">
                  {item.price}
                </p><br></br>

               <Link
  to={item.id === 1 ? "/hc" : `/collections/${item.id}`}
  className="blue-btn"
>
  View Details
</Link>



              </div>
            </div>
          ))}
        </div>
      </div>
{/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-6">
        © 2025 Artora. All rights reserved.
      </footer>
    </div>
  );
};

export default Jewellery;
