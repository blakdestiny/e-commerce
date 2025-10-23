import React from 'react';
import ShopNoww from "../css/ShopNoww.css";
import {Link} from "react-router-dom";


export default function ShopNow() {
  return (
   <div className="ddl container-fluid">
    <div className="row">
        <div className="col-md-6">
            <div className="text-left">
             <div>
                <h1 className="chg">FIND CLOTHES <br />THAT MATCHES<br />YOUR STYLE</h1> 
                </div>
            <div>Browse through our diverse meticulously crafted garments, designed <p>
                to bring out your individuality and cater to your sense of style.</p></div>
           
            <Link to ="/selling"><button type="button" className="butn btn stretch-btn">Shop Now</button></Link>
            
            <div className="row2">
                <div className="col-md-4 qr2">
                    <p className="tt"><h2>200+</h2></p>
                    <p className="tn">International Brands</p>
                </div>
                <div className="col-md-4 custom-divider qr3">
                    <p className="tt"><h2>2,000+</h2></p>
                    <p className="tn">High-Quality Products</p>
                </div>
                <div className="col-md-4 qr4">
                    <p className="tt"><h2>30,000+</h2></p>
                    <p className="tn">Happy Customers</p>
                </div>
            </div> 
            </div>
        </div>
        <div className="col-md-6 dert">
            <img src="https://plus.unsplash.com/premium_photo-1673758910965-511a8d669eea?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="models" 
             className="img -mg-responsive w-100"
              style={{ height: "auto", width: "102.5%"}} />
            {/* https://images.unsplash.com/photo-1633549071611-91f58a6c5dde?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=392 */}
        </div>
    </div>
   </div>
  );
}

