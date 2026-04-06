import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import ProductList from "./ProductList";
import AddProduct from "./AddProduct";
import Buyer from "./Buyer";
import Farmer from "./Farmer";
import Orders from "./Orders";
import Login from "./Login";
import FarmerLogin from "./FarmerLogin";

function App() {
  return (
    <Router>

      <nav className="navbar navbar-dark bg-success p-3">
        <Link className="navbar-brand" to="/">
          🌾 agriculture
        </Link>

        <div>
          <Link className="btn btn-light me-2" to="/farmer">
            Farmer
          </Link>

          <Link className="btn btn-info me-2" to="/buyer">
            Buyer
          </Link>

          <Link className="btn btn-light me-2" to="/products">
            Products
          </Link>

          <Link className="btn btn-warning me-2" to="/add-product">
            Add Product
          </Link>

          <Link className="btn btn-dark" to="/orders">
            Orders
          </Link>
        </div>
      </nav>

      <Routes>

        <Route path="/" element={<ProductList />} />

        <Route path="/products" element={<ProductList />} />

        <Route path="/add-product" element={<AddProduct />} />

        <Route path="/buyer" element={<Buyer />} />

        <Route path="/farmer" element={<Farmer />} />

        <Route path="/orders" element={<Orders />} />

        <Route path="/login" element={<Login />} />

        <Route path="/farmer-login" element={<FarmerLogin />} />

      </Routes>

    </Router>
  );
}

export default App;