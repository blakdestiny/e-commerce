import React from "react";
import Castomers from "../css/Castomers.css";

export default function Customers() {
  return (
    <div className="container">
      {/* Header */}
      <div className="row sty text-left my-4">
        <div className="col-md-9">
          <h3 className="fs-4 fw-bold bhn">OUR HAPPY CUSTOMERS</h3>
        </div>
        <div className="col-md-3 ner" style={{marginTop:20,alignItems:"flex-end",fontWeight:20}}>
          <span className="arrow me-2">&#8592;</span>
          <span className="arrow">&#8594;</span>
        </div>
      </div>


      <div className="row1"  style={{padding:"20px"}}>
        <div className="col-md-4"  style={{border: "1px solid #ddd",padding: "13px",
            borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }} >
        <div className="stars">★★★★★</div>
        <div className="mb-2 d-flex align-items-center gap-2">
            <div style={{ display: "flex", alignItems: "center" }}>
            <h5 className="h4 fw-bold text-left">Sarah M.</h5> 
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Eo_circle_green_checkmark.svg/2048px-Eo_circle_green_checkmark.svg.png"
            alt="Verified Checkmark"
         style={{ width: "20px", height: "20px", marginLeft: "8px" }} />
        </div>
        <p className="text-left">
      "I'm blown away by the quality and style of the<br />clothes I received from Shop.co. From casual
      <br />wear to elegant dresses, every piece I've bought<br />
       has exceeded my expectations."</p>
        </div>
        </div>

        <div className="tetr col-md-4"  style={{border: "1px solid #ddd",padding: "13px",
            borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }} >
        <div className="stars">★★★★★</div>
        <div className="mb-2 d-flex align-items-center gap-2">
            <div style={{ display: "flex", alignItems: "center" }}>
            <h5 className="h4 fw-bold text-left">Sarah M.</h5> 
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Eo_circle_green_checkmark.svg/2048px-Eo_circle_green_checkmark.svg.png"
            alt="Verified Checkmark"
         style={{ width: "20px", height: "20px", marginLeft: "8px" }} />
        </div>
        <p className="text-left">
      "I'm blown away by the quality and style of the<br />clothes I received from Shop.co. From casual
      <br />wear to elegant dresses, every piece I've bought<br />
       has exceeded my expectations."</p>
        </div>
        </div>

        <div className="col-md-4"  style={{border: "1px solid #ddd",padding: "13px",
            borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }} >
        <div className="stars">★★★★★</div>
        <div className="mb-2 d-flex align-items-center gap-2">
            <div style={{ display: "flex", alignItems: "center" }}>
            <h5 className="h4 fw-bold text-left">Sarah M.</h5> 
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Eo_circle_green_checkmark.svg/2048px-Eo_circle_green_checkmark.svg.png"
            alt="Verified Checkmark"
         style={{ width: "20px", height: "20px", marginLeft: "8px" }} />
        </div>
        <p className="text-left">
      "I'm blown away by the quality and style of the<br />clothes I received from Shop.co. From casual
      <br />wear to elegant dresses, every piece I've bought<br />
       has exceeded my expectations."</p>
        </div>
        </div>
      </div>
    </div>
  );
}


// <div className="col-m
//           style={{
//             border: "1px solid #ddd",
//             padding: "16px",
//             borderRadius: "8px",
//             boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
//           }}
//         >
//           <div className="stars">★★★★★</div>
//           <div className="mb-2 d-flex align-items-center gap-2">
//             {/* Stars */}
//             <div style={{ display: "flex", alignItems: "center" }}>
//               {/* Customer Name */}
//               <h5 className="h4 fw-bold text-left">Sarah M.</h5>
//               <img
//                 src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Eo_circle_green_checkmark.svg/2048px-Eo_circle_green_checkmark.svg.png"
//                 alt="Verified Checkmark"
//                 style={{ width: "20px", height: "20px", marginLeft: "8px" }}
//               />
//             </div>
//           </div>

//           {/* Review Text */}
//           <p className="text-left">
//             "I'm blown away by the quality and style of the clothes I received
//             from Shop.co. From casual <p></p>
//             wear to elegant dresses, every piece I've bought has exceeded my
//             expectations."
//           </p>
//         </div>