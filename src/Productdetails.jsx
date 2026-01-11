import React from "react";
import { Link } from "react-router-dom";

const Productdetails = () => {
  const collections = [
    {
      name: "Handcrafted Silver Jewelry",
      desc: "Elegant silver jewelry handcrafted by skilled artisans.",
      img: "https://annacalvert.co.uk/cdn/shop/collections/Handmade_Silver_Necklaces_b471942a-5577-44cc-b25f-525739d308dc.jpg?v=1632094976&width=1500",
      link: "/cc", 
    },
    {
      name: "Oxidized Jewelry Collection",
      desc: "Traditional oxidized designs inspired by tribal art.",
      img: "https://assets.myntassets.com/w_360,q_50,,dpr_2,fl_progressive,f_webp/assets/images/28429470/2024/3/22/b9ff5288-aba6-437a-a58d-fe3b4bc201961711095687293TeejhEluruOxidisedSilverJewelleryGiftSet1.jpg",
    },
    {
      name: "Wooden Handicrafts",
      desc: "Eco-friendly wooden decor crafted using traditional methods.",
      img: "https://m.media-amazon.com/images/I/512rCCfH5YL._AC_UF894,1000_QL80_.jpg",
    },
    {
      name: "Clay & Pottery Art",
      desc: "Handmade pottery reflecting India’s cultural heritage.",
      img: "https://images.squarespace-cdn.com/content/v1/625d56ba29252c11b04422e6/4f1ce6f1-a209-4582-a1b8-8b1eedb40707/g79k0yR-BZr9Q02RqWrBCTbhOJDQE1zowtAskHSpPNTigaMuk1jUORa8bwFFwD8XGiQe6ui0.jpg",
    },
    {
      name: "Traditional Fabric Earrings",
      desc: "Authentic handmade fabric earrings by artisans.",
      img: "https://www.telanaari.com/cdn/shop/files/telanaari-handmade-earrings-fabric-fantasia-pink-jhumka-1-39831532798108.jpg?v=1742486604&width=1080",
    },
    {
      name: "Handcrafted Gift Sets",
      desc: "Beautiful handmade gift collections for every occasion.",
      img: "https://www.marthastewart.com/thmb/e-YQLk5gwXKqBfW1gGaQIM-esxg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/tea-gift-box-020-d111537_vert-92530a6adc0743cb9414933bd7342cf5.jpg",
    },
    {
      name: "Natural Fiber Decor",
      desc: "Sustainable decor made from natural fibers.",
      img: "https://thumbs.dreamstime.com/b/intricate-macrame-wall-hanging-decor-handmade-fiber-art-boho-style-cream-beige-colors-natural-home-decoration-tapestry-bohemian-385670311.jpg",
    },
    {
      name: "Artisan Home Essentials",
      desc: "Daily-use handmade essentials with timeless appeal.",
      img: "https://thehouseofthings.com/media/ves/brand/home-artisan-supporting-image-700x470_UP.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">

      
      <div className="text-center py-16 px-6">
        <h1 className="text-5xl font-extrabold mb-4">
          Artora Handmade Collections
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore a curated selection of authentic handmade collections crafted
          by skilled artisans across India.
        </p>
      </div>

     
      <div className="px-6 lg:px-20 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {collections.map((item, index) => {
            const CardContent = (
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {item.desc}
                  </p>

                  <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded transition hover:from-blue-600 hover:to-blue-800">
                    View Collections
                  </button>
                </div>
              </div>
            );

            return (
              <div key={index}>
                {item.link ? (
                  <Link to={item.link}>{CardContent}</Link>
                ) : (
                  CardContent
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-10 text-center text-sm">
        © 2025 Artora. All rights reserved.
      </footer>
    </div>
  );
};

export default Productdetails;
