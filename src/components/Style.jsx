import React from "react";
import Styel from "../css/Styel.css"

export default function Style() {
  return (
    <div className="container"  style={{ padding: '20px', backgroundColor: '#f5f5f5', borderRadius:'10px' }}>
      <div className=" text-center my-4">
         <h3 className="sty fw-bold">BROWSE BY DRESS STYLE</h3>
      </div>  
   {/* Top Image Row */}
<div className="row align-items-center text-center">
  <div className="vspace col-md-4">
    <img
      src="https://images.unsplash.com/photo-1613908892468-14f4f93f5cda?..."
      alt="casual"
      className="img img-responsive img-rounded mx-auto d-block"
      style={{ height: "240px", width: "100%", objectFit: "cover" }}
    />
     <div
      style={{
        position: "absolute",
        top: "50%",
        left: "20px",
        transform: "translate(-35%,-300%)",
        color: "black",
        fontWeight: "bold",
        fontSize: "24px",
        textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
        textAlign: "center",
        width: "100%",
        padding: "0 10px",
      }}
    >
      Casual
    </div>
  </div>
  <div className="col-md-8">
    <img
      src="https://images.unsplash.com/photo-1613908892468-14f4f93f5cda?..."
      alt="casual"
      className="img img-responsive img-rounded mx-auto d-block"
      style={{ height: "240px", width: "100%", objectFit: "cover" }}
    />
     <div
      style={{
        position: "absolute",
        top: "50%",
        left: "20px",
        transform: "translate(-43%,-300%)",
        color: "black",
        fontWeight: "bold",
        fontSize: "24px",
        textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
        textAlign: "center",
        width: "100%",
        padding: "0 10px",
      }}
    >
      Formal
    </div>
  </div>
</div>

{/* Bottom Image Row */}
<div className="row align-items-center text-center" style={{ marginTop: "2rem"}}>
  <div className="vspace col-md-8 mb-3 mb-md-0">
    <img
      src="https://images.unsplash.com/photo-1613908892468-14f4f93f5cda?..."
      alt="casual"
      className="img img-responsive img-rounded mx-auto d-block"
      style={{ height: "240px", width: "100%", objectFit: "cover" }}
    />
     <div
      style={{
        position: "absolute",
        top: "50%",
        left: "20px",
        transform: "translate(-43%,-300%)",
        color: "black",
        fontWeight: "bold",
        fontSize: "24px",
        textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
        textAlign: "center",
        width: "100%",
        padding: "0 10px",
      }}
    >
      Party
    </div>
  </div>
  <div className="col-md-4">
    <img
      src="https://images.unsplash.com/photo-1613908892468-14f4f93f5cda?..."
      alt="casual"
      className="img img-responsive img-rounded mx-auto d-block"
      style={{ height: "240px", width: "100%", objectFit: "cover" }}
    />
     <div
      style={{
        position: "absolute",
        top: "50%",
        left: "20px",
        transform: "translate(-35%,-300%)",
        color: "black",
        fontWeight: "bold",
        fontSize: "24px",
        textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
        textAlign: "center",
        width: "100%",
        padding: "0 10px",
      }}
    >
      Gym
    </div>
  </div>
</div>
    </div>
  );
}
  