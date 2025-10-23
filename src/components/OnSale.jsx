import React from 'react'
import OnSales from "../css/OnSales.css";


export default function OnSale() {
  return (
    <div className="onsale container-fluid text-center" style={{paddingBottom:30}}>
       <h3 font-size="32px" font-weight="600"  class="on-sale-name text-center">PRODUCTS FOR YOU</h3>
        <div style={{backgroundColor:"whitesmoke"}}>
         <div className="bottns">
            <button type="button" class="btn btn-light"  style={{border:"1px solid black"}}>Shoes</button>
            <button type="button" class="btn btn-light"  style={{border:"1px solid black"}}>Seasonal Wear</button>
            <button type="button" class="btn btn-light"  style={{border:"1px solid black"}}>Footwear</button>
            <button type="button" class="btn btn-light"  style={{border:"1px solid black"}}>Electronics</button>

         </div>

        <div width="25" className='ProductListings' >
            <h3 font-size="32px" font-weight="bold"  class="on-sale-name text-center">CLOTHES</h3>
            <div className="row">
                <div className="col-md-4">
                     <div style={{ position: "absolute",  top: "15%",
                left: "43%",transform: "translate(-50%,-50%)",color: "black",fontWeight: "bold",
                fontSize: "54px",textShadow: "2px 2px 4px rgba(0,0,0,0.6)",textAlign: "center",width: "100%",padding: "0 10px",
                }}>Males</div>
                    <img src="https://images.unsplash.com/photo-1600574691453-499962cc0611?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="Male" />
                </div> 


                <div className="col-md-4">
                     <div style={{ position: "absolute",  top: "15%",
                left: "49%",transform: "translate(-50%,-50%)",color: "black",fontWeight: "bold",
                fontSize: "54px",textShadow: "2px 2px 4px rgba(0,0,0,0.6)",textAlign: "center",width: "100%",padding: "0 10px",
                }}>Females</div>
                    <img src="https://images.unsplash.com/photo-1583777256053-1ac2b4ea398f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="Female" />
                </div>


                <div className="col-md-4">
                    <div style={{ position: "absolute",  top: "5%",
                left: "49%",transform: "translate(-50%,-50%)",color: "black",fontWeight: "bold",
                fontSize: "54px",textShadow: "2px 2px 4px rgba(0,0,0,0.6)",textAlign: "center",width: "100%",padding: "0 10px",
                }}>Kids</div>
                    <img src="https://plus.unsplash.com/premium_photo-1693242804074-20a78966f4e6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="Kids" />
                </div>
            </div>
        </div>
         {/* Accessories */}
         <h3 font-size="32px" font-weight="book" color="greyBase" class="on-sale-name text-center" >ACCESSORIES</h3>
        <div width="25" className='ProductListings'>
            <div className="row">
                <div className="col-md-4">
                    <div style={{ position: "absolute",  top: "8%",
                left: "49%",transform: "translate(-50%,-50%)",color: "black",fontWeight: "bold",
                fontSize: "54px",textShadow: "2px 2px 4px rgba(0,0,0,0.6)",textAlign: "center",width: "100%",padding: "0 10px",
                }}>Glasses</div>
                    <img src="https://images.unsplash.com/photo-1524255684952-d7185b509571?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="Glasses" />
                </div>
                <div className="col-md-4">
                    <div style={{ position: "absolute",  top: "10%",
                left: "50%",transform: "translate(-50%,-50%)",color: "black",fontWeight: "bold",
                fontSize: "54px",textShadow: "2px 2px 4px rgba(0,0,0,0.6)",textAlign: "center",width: "100%",padding: "0 10px",
                }}>Jewelleries</div>
                    <img src="https://plus.unsplash.com/premium_photo-1681276169690-a22f1193c784?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="Jewelleries" />
                </div>
                <div className="col-md-4">
                    <div style={{ position: "absolute",  top: "15%",
                left: "43%",transform: "translate(-50%,-50%)",color: "black",fontWeight: "bold",
                fontSize: "54px",textShadow: "2px 2px 4px rgba(0,0,0,0.6)",textAlign: "center",width: "100%",padding: "0 10px",
                }}>Bags</div>
                    <img src="https://images.unsplash.com/photo-1599108859613-88a1fff8e2e4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="Bags" />
                </div>
            </div>
        </div>

        </div>        
    </div>
  );
}



/*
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
  </div> */