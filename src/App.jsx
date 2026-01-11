import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./Signup";
import Login from "./Login";
import Profile from "./Profile";
import Shop from "./Shop";
import Logout from "./Logout";
import Productdetails from "./Productdetails";
import Cart from "./Cart";
import Order from "./Order";
import Contact from "./Contact";

import Dashboard from "./Dashboard";
import Productmanagement from "./Productmanagement";
import Jewellery from "./Jewellery";
import Necklace from "./Necklace";
import Handcrafted from "./Handcrafted";
import Ordermanagement from "./Ordermanagement";
import Collection from "./Collection";
import Journal from "./Journal";
import Srty from "./Srty";
import Aboutt from "./Aboutt";
import Review from "./Review";
import Payments from "./Payments";
import BuyNow from "./Buynow";
import Checkout from "./Checkout";
import Silvercart from "./Silvercart";
import Checkoutsilver from "./Checkoutsilver";
import Necklacecart from "./Necklacecart";
import Necklacecheckout from "./Necklacecheck";
import Cartcheckout from "./Cartcheck";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/product" element={<Productdetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<Order />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/db"element={<Dashboard/>}/>
        <Route path="/pm"element={<Productmanagement/>}/>
        <Route path="/collections"element={<Jewellery/>}/>
        <Route path="/nc"element={<Necklace/>}/>
        <Route path="/hc"element={<Handcrafted/>}/>
        <Route path="/om"element={<Ordermanagement/>}/>
        <Route path="/cc"element={<Collection/>}/>
        <Route path="/jl"element={<Journal/>}/>
        <Route path="/st"element={<Srty/>}/>
        <Route path="/abt"element={<Aboutt/>}/>
        <Route path="/review"element={<Review/>}/>
        <Route path="/payment"element={<Payments/>}/>
        <Route path="/buy"element={<BuyNow/>}/>
        <Route path="/check"element={<Checkout/>}/>
        <Route path="/silver"element={<Silvercart/>}/>
        <Route path="/cs"element={<Checkoutsilver/>}/>
        <Route path="/c"element={<Necklacecart/>}/>
        <Route path="/ncc"element={<Necklacecheckout/>}/>
        <Route path="/ch"element={<Cartcheckout/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
