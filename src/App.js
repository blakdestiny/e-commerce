
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./components/Shop";
import ShopNow from "./components/ShopNow";
import Brands from "./components/Brands";
import NewArrivals from "./components/NewArrivals";
import Selling from "./components/Selling";
import Style from "./components/Style";
import Customers from "./components/Customers";
import LatestOferrs from "./components/LatestOferrs";
import Footer from "./components/Footer";
import OnSale from "./components/OnSale";

const App = () => (
  <BrowserRouter>
    <div className="App">
         <Shop />
      <Routes>
        <Route index element={
          <>
          <ShopNow />
          <Brands />
          <NewArrivals />
          <Selling />
          <Style />
          <Customers />
          <LatestOferrs />
          </>
        } />

        <Route path="/" element={<Shop />} />
        <Route path="/shopnow" element={<ShopNow />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/newarrivals" element={<NewArrivals />} />
        <Route path="/selling" element={<Selling />} />
        <Route path="/style" element={<Style />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/latestoffers" element={<LatestOferrs />} />
        <Route path="/onSale" element={<OnSale />} />
      </Routes>
      <Footer />
    </div>
  </BrowserRouter>
);

export default App;






// const App = () => (
//   <BrowserRouter>
//     <div className="App">
//       <Routes>
//         <Route path="/" element={<Shop />} />
//         <Route path="/shopnow" element={<ShopNow />} />
//         <Route path="/brands" element={<Brands />} />
//         <Route path="/newarrivals" element={<NewArrivals />} />
//         <Route path="/selling" element={<Selling />} />
//         <Route path="/style" element={<Style />} />
//         <Route path="/customers" element={<Customers />} />
//         <Route path="/latestoffers" element={<LatestOferrs />} />
//       </Routes>
//       <Footer />
//     </div>
//   </BrowserRouter>
// );