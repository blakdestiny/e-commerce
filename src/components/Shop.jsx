import React from "react";
import Shopp from "../css/Shopp.css";
import{Link} from "react-router-dom";


export default function Shop() {
  return (
   <nav class="navbar navbar-default navbar navbar-expand-lg sticky-top bg-white shadow-sm py-3" id="design">
  <div class="container" id="pos">
    <a class="navbar-brand fw-bold fs-4 " href="#">
      <img src="https://cdn.nwe.io/files/x/f1/62/2f7b68fb9a90030823744af2d86b.png" alt="Shop Logo" height="25"  />
    </a>          

     {/* Brand and toggle get grouped for better mobile display  */}
    <div class="navbar-header">
      <button type="button" class="navbar-toggle collapsed" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1" aria-expanded="false">
        <span class="sr-only">Toggle navigation</span>
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
      </button>
    </div>

    {/* Collect the nav links, forms, and other content for toggling  */}
    <div class="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
      <ul class="nav navbar-nav">
            <li class="dropdown">
          <a href="#" class="dropdown-toggle" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">Homes <span class="caret"></span></a>
          <ul class="dropdown-menu">
            <li><a href="#">Male</a></li>
            <li><a href="#">Female</a></li>
            <li><a href="#">Kids</a></li>
            <li role="separator" class="divider"></li>
            <li><a href="#">Clothes</a></li>
            <li role="separator" class="divider"></li>
            <li><a href="#">One more separated link</a></li>
          </ul>
          </li> 
        <li><Link to = "/onSale">On Sale</Link></li>
        <li><a href="#">New Arrivals</a></li>
        <li><a href="#">Brand</a></li>
      </ul>
      
      <form class="navbar-form navbar-left">
        <div class="form-group">
        <input type="text" class="form-control" placeholder="Search for products..." />
        </div>
      </form>
      <ul class="nav navbar-nav navbar-right">
        <li><a href="#"><img src="https://cdn-icons-png.flaticon.com/512/5166/5166615.png" alt="Cart" height="30" /></a></li>
        <li><a href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlaWf9e18KWssOp6veZWhj6UmfASj3msWjVw&s" alt="Contact" height="30" /></a></li>
      </ul>
    </div>
  </div>
</nav> 
  );
}


