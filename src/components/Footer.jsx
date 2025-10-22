import React from "react";

export default function Footer() {
  return (
    <div className="container" style={{ backgroundColor: "whitesmoke" }}>
      <div className="col-md-4">
        <div
          className="head1 text-left"
          style={{ color: "black", fontFamily: "Times New Roman-san-serif" }}
        >
          <h3>SHOP.CO</h3>
        </div>
        <div className="textt text-left">
          We have clothes that suit your style and <br />
          which you're proud to wear.
          <br /> From women to men
        </div>
        <div className="iconimg">
          <div
            className="dg"
            style={{
              display: "flex",
              justifyContent: "flex-start",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/665/665228.png"
              alt="X"
              className="img-responsive"
              style={{ width: "35px", height: "35px" }}
            />
            <img
              src="https://www.pngplay.com/wp-content/uploads/9/Facebook-Logo-Transparent-Free-PNG.png"
              alt="Facebook"
              className="img-responsive"
              style={{ width: "45px", height: "40px" }}
            />
            <img
              src="https://www.pngfind.com/pngs/m/2-23339_black-and-white-instagram-logo-instagram-logo-2018.png"
              alt="Instagram"
              className="img-responsive"
              style={{ width: "35px", height: "35px" }}
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
              alt="Github"
              className="img-responsive"
              style={{ width: "35px", height: "30px" }}
            />
          </div>
        </div>
      </div>
      <div className="col-md-8">
        <div className="row5">
          <div className="col-md-3" style={{ textAlign: "left" }}>
            <div style={{ color: "black", margin: "20px 0px 20px 0px" }}>
              COMPANY
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              About
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Features
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Works
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Careers
            </div>
          </div>

          <div className="col-md-3" style={{ textAlign: "left" }}>
            <div style={{ color: "black", margin: "20px 0px 20px 0px" }}>
              COMPANY
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              About
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Features
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Works
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Careers
            </div>
          </div>
          <div className="col-md-3" style={{ textAlign: "left" }}>
            <div style={{ color: "black", margin: "20px 0px 20px 0px" }}>
              COMPANY
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              About
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Features
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Works
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Careers
            </div>
          </div>
          <div className="col-md-3" style={{ textAlign: "left" }}>
            <div style={{ color: "black", margin: "20px 0px 20px 0px" }}>
              COMPANY
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              About
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Features
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Works
            </div>
            <div style={{ color: "rgba(87, 82, 82, 1)", marginBottom: 10 }}>
              Careers
            </div>
          </div>
           
           <div style={{ marginTop: 20 }}>
          <div
            className="payment-logo"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 25,
            }}
           >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
              alt="Paypal"
              style={{ height: 20 }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
              alt="Visa"
              style={{ height: 20 }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
              alt="Mastercard"
              style={{ height: 20 }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/46/Bitcoin.svg"
              alt="Bitcoin"
              style={{ height: 20 }}
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt_l-TdqXNOO8-SnFpcKIGg0OUQZjygNx7Ew&s"
              alt="ApplePay"
              style={{ height: 20 }}
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt_l-TdqXNOO8-SnFpcKIGg0OUQZjygNx7Ew&s"
              alt="GooglePay"
              style={{ height: 20 }}
            />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
