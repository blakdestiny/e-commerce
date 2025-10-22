import logo from "./logo.svg";
import "./App.css";
import Shop from "./components/Shop";
import ShopNow from "./components/ShopNow";
import Brands from "./components/Brands";
import NewArrivals from "./components/NewArrivals";
import Selling from "./components/Selling";
import Style from "./components/Style";
import Customers from "./components/Customers";
import LatestOferrs from "./components/LatestOferrs";
import Footer from "./components/Footer";
import Brand from "./components/Brand";
import { BrowserRouter } from "react-router-dom";


function App() {
  return (

<BrowserRouter>
<div className="App">
    <Shop />
     <ShopNow />
     <Brands />
     <NewArrivals />
     <Selling />
     <Style />
     <Customers />
     <LatestOferrs />
     <Footer />

     
</div>
</BrowserRouter>


//     <BrowserRouter> 
//     <div className="App">
//      <Shop />

//       <Routes>
//         <Route index element={ <> 
//           <ShopNow />
//         </>
//       } />
//         <Route path="/details" element={<Brand />} />
//       </Routes>
// </div>  
// </BrowserRouter>  
  );
}
export default App;
