import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  return (
    <div className="container mt-5">
      <h2>Welcome to AgriValue 🌾</h2>
      <p>Empowering Farmers Through Value-Added Products</p>
    </div>
  );
}

function Login() {
  return (
    <div className="container mt-5">
      <h2>Login Page</h2>
      <input className="form-control mb-2" placeholder="Email" />
      <input className="form-control mb-2" type="password" placeholder="Password" />
      <button className="btn btn-success">Login</button>
    </div>
  );
}

function FarmerDashboard() {
  return (
    <div className="container mt-5">
      <h2>Farmer Dashboard</h2>
      <button className="btn btn-primary">Add Product</button>
    </div>
  );
}

function BuyerDashboard() {
  return (
    <div className="container mt-5">
      <h2>Buyer Dashboard</h2>
      <button className="btn btn-warning">Browse Products</button>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>
      <p>Manage Users & Transactions</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <Link className="navbar-brand" to="/">AgriValue</Link>
          <div>
            <Link className="btn btn-light me-2" to="/login">Login</Link>
            <Link className="btn btn-light me-2" to="/farmer">Farmer</Link>
            <Link className="btn btn-light me-2" to="/buyer">Buyer</Link>
            <Link className="btn btn-light" to="/admin">Admin</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/farmer" element={<FarmerDashboard />} />
        <Route path="/buyer" element={<BuyerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

