import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Mock Data Store
const mockData = {
  users: [
    { id: 1, email: "admin@123.com", password: "123", role: "admin", name: "Admin User" },
    { id: 2, email: "farmer@123.com", password: "123", role: "farmer", name: "Rajesh", phone: "1234567890" },
    { id: 3, email: "buyer@123.com", password: "123", role: "buyer", name: "Priya", company: "Global Foods" }
  ],
  products: [
    { id: 1, farmerId: 2, name: "Organic Honey", category: "Processed", price: 25, stock: 50, description: "Pure organic honey", image: "🍯" },
    { id: 2, farmerId: 2, name: "Handmade Cheese", category: "Dairy", price: 15, stock: 30, description: "Artisan cheese", image: "🧀" },
    { id: 3, farmerId: 2, name: "Organic Jam", category: "Processed", price: 12, stock: 40, description: "Homemade fruit jam", image: "🍓" },
    { id: 4, farmerId: 2, name: "Fresh Butter", category: "Dairy", price: 18, stock: 25, description: "Farm fresh butter", image: "🧈" },
    { id: 5, farmerId: 2, name: "Dried Herbs", category: "Spices", price: 8, stock: 60, description: "Organic dried herbs", image: "🌿" },
    { id: 6, farmerId: 2, name: "Pickled Vegetables", category: "Processed", price: 10, stock: 35, description: "Traditional pickles", image: "🥒" },
    { id: 7, farmerId: 2, name: "Olive Oil", category: "Oil", price: 30, stock: 45, description: "Extra virgin olive oil", image: "🫒" },
    { id: 8, farmerId: 2, name: "Wheat Flour", category: "Grains", price: 6, stock: 100, description: "Stone ground flour", image: "🌾" },
    { id: 9, farmerId: 2, name: "Apple Cider", category: "Beverages", price: 14, stock: 55, description: "Fresh apple cider", image: "🍎" },
    { id: 10, farmerId: 2, name: "Yogurt", category: "Dairy", price: 8, stock: 40, description: "Homemade yogurt", image: "🥛" },
    { id: 11, farmerId: 2, name: "Dried Fruits", category: "Processed", price: 16, stock: 38, description: "Mixed dried fruits", image: "🍇" },
    { id: 12, farmerId: 2, name: "Tomato Sauce", category: "Processed", price: 9, stock: 50, description: "Homemade tomato sauce", image: "🍅" },
    { id: 13, farmerId: 2, name: "Eggs", category: "Poultry", price: 7, stock: 80, description: "Free-range eggs", image: "🥚" },
    { id: 14, farmerId: 2, name: "Maple Syrup", category: "Sweeteners", price: 22, stock: 28, description: "Pure maple syrup", image: "🍁" },
    { id: 15, farmerId: 2, name: "Peanut Butter", category: "Spreads", price: 11, stock: 42, description: "Natural peanut butter", image: "🥜" }
  ],
  orders: [
    { id: 1, buyerId: 3, productId: 1, quantity: 5, status: "Pending", date: "2024-01-15" }
  ],
  feedback: []
};

function Home() {
  return (
    <>
      <div className="hero-section text-center">
        <div className="container">
          <h1 className="hero-title">🌾 AgriValue</h1>
          <p className="hero-subtitle">Empowering Farmers Through Value-Added Products</p>
          <p className="mb-4">Connect farmers with global buyers and promote rural entrepreneurship through technology</p>
          <Link to="/login" className="btn btn-light btn-custom btn-lg">Get Started</Link>
        </div>
      </div>

      <div className="container my-5">
        <h2 className="text-center mb-5">Our Platform Features</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card feature-card">
              <div className="card-body text-center p-4">
                <div className="feature-icon">👨🌾</div>
                <h3 className="mb-3">For Farmers</h3>
                <p>List products, manage inventory, and connect with global buyers to expand your market reach</p>
                <Link to="/farmer" className="btn btn-success mt-2">Farmer Login</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card feature-card">
              <div className="card-body text-center p-4">
                <div className="feature-icon">🛒</div>
                <h3 className="mb-3">For Buyers</h3>
                <p>Browse quality products, place orders seamlessly, and provide valuable feedback to farmers</p>
                <Link to="/buyer" className="btn btn-warning mt-2">Buyer Login</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card feature-card">
              <div className="card-body text-center p-4">
                <div className="feature-icon">⚙️</div>
                <h3 className="mb-3">For Admin</h3>
                <p>Manage users, oversee transactions, and maintain a secure and efficient platform</p>
                <Link to="/admin" className="btn btn-primary mt-2">Admin Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <div className="stat-box">
                <div className="stat-number">500+</div>
                <p className="text-muted">Active Farmers</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-box">
                <div className="stat-number">1000+</div>
                <p className="text-muted">Products Listed</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-box">
                <div className="stat-number">50+</div>
                <p className="text-muted">Countries Reached</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-box">
                <div className="stat-number">$2M+</div>
                <p className="text-muted">Revenue Generated</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-section text-center">
        <div className="container">
          <h2 className="mb-4">Ready to Transform Rural Entrepreneurship?</h2>
          <p className="mb-4 fs-5">Join thousands of farmers and buyers creating value together</p>
          <Link to="/login" className="btn btn-light btn-custom">Join Now</Link>
        </div>
      </div>
    </>
  );
}

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = mockData.users.find(u => u.email === email.trim() && u.password === password.trim());
    if (user) {
      setUser(user);
      navigate(`/${user.role}`);
    } else {
      alert("Invalid credentials. Please check email and password.");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="text-center mb-4">Login</h2>
              <input className="form-control mb-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} onKeyPress={handleKeyPress} />
              <input className="form-control mb-3" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyPress={handleKeyPress} />
              <button className="btn btn-success w-100" onClick={handleLogin}>Login</button>
              <div className="mt-3 text-muted small">
                <p>Demo Credentials:</p>
                <p>Admin: admin@123.com / 123</p>
                <p>Farmer: farmer@123.com / 123</p>
                <p>Buyer: buyer@123.com / 123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FarmerDashboard({ user }) {
  const [products, setProducts] = useState(mockData.products.filter(p => p.farmerId === user?.id));
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", category: "", price: "", stock: "", description: "", image: "📦" });

  const addProduct = () => {
    const newProduct = { ...formData, id: Date.now(), farmerId: user.id, price: parseFloat(formData.price), stock: parseInt(formData.stock) };
    setProducts([...products, newProduct]);
    mockData.products.push(newProduct);
    setShowForm(false);
    setFormData({ name: "", category: "", price: "", stock: "", description: "", image: "📦" });
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="container-fluid" style={{background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh', paddingTop: '30px', paddingBottom: '50px'}}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="display-5 fw-bold" style={{color: '#2c3e50'}}>👨🌾 Farmer Dashboard</h2>
          <p className="lead" style={{color: '#34495e'}}>Selling Value-Added Products</p>
          <p className="text-muted">Welcome, <strong>{user?.name}</strong></p>
        </div>
        
        <div className="text-center mb-4">
          <button className="btn btn-success btn-lg shadow" onClick={() => setShowForm(!showForm)} style={{borderRadius: '50px', padding: '12px 40px'}}>
            {showForm ? "❌ Cancel" : "➕ Add New Product"}
          </button>
        </div>

        {showForm && (
          <div className="card mb-4 shadow-lg" style={{borderRadius: '15px', border: 'none'}}>
            <div className="card-body p-4">
              <h5 className="mb-4">📝 Add New Product</h5>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <input className="form-control" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="col-md-6 mb-3">
                  <input className="form-control" placeholder="Category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
                </div>
                <div className="col-md-4 mb-3">
                  <input className="form-control" type="number" placeholder="Price ($)" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                </div>
                <div className="col-md-4 mb-3">
                  <input className="form-control" type="number" placeholder="Stock Quantity" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} />
                </div>
                <div className="col-md-4 mb-3">
                  <input className="form-control" placeholder="Emoji Icon" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} />
                </div>
                <div className="col-12 mb-3">
                  <textarea className="form-control" rows="3" placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                </div>
              </div>
              <button className="btn btn-success btn-lg w-100" onClick={addProduct}>💾 Save Product</button>
            </div>
          </div>
        )}

        <h4 className="mb-4 fw-bold text-center" style={{color: '#2c3e50'}}>📦 My Products ({products.length})</h4>
        <div className="row g-4">
          {products.map(product => (
            <div key={product.id} className="col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm" style={{borderRadius: '15px', border: 'none', transition: 'transform 0.3s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-body text-center">
                  <div style={{fontSize: '4rem', marginBottom: '15px'}}>{product.image}</div>
                  <h5 className="fw-bold">{product.name}</h5>
                  <span className="badge bg-info mb-2">{product.category}</span>
                  <p className="text-muted small">{product.description}</p>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-bold text-success" style={{fontSize: '1.3rem'}}>${product.price}</span>
                    <span className="badge bg-secondary">{product.stock} units</span>
                  </div>
                  <button className="btn btn-danger btn-sm w-100" onClick={() => deleteProduct(product.id)}>🗑️ Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuyerDashboard({ user }) {
  const [products] = useState(mockData.products);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(mockData.orders.filter(o => o.buyerId === user?.id));
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState("");

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
    alert(`${product.name} added to cart`);
  };

  const placeOrder = () => {
    const newOrders = cart.map(item => ({
      id: Date.now() + Math.random(),
      buyerId: user.id,
      productId: item.id,
      productName: item.name,
      quantity: item.quantity,
      total: item.price * item.quantity,
      status: "Pending",
      date: new Date().toISOString().split('T')[0]
    }));
    setOrders([...orders, ...newOrders]);
    mockData.orders.push(...newOrders);
    setCart([]);
    alert("Order placed successfully!");
  };

  const submitFeedback = () => {
    mockData.feedback.push({ buyerId: user.id, feedback, date: new Date().toISOString() });
    alert("Feedback submitted!");
    setFeedback("");
    setShowFeedback(false);
  };

  return (
    <div className="container mt-4">
      <h2>🛒 Buyer Dashboard - Buy Products</h2>
      <p>Welcome, {user?.name}</p>

      <h4>Browse Products</h4>
      <div className="row mb-4">
        {products.map(product => (
          <div key={product.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h2 className="text-center">{product.image}</h2>
                <h5>{product.name}</h5>
                <p className="text-muted">{product.category}</p>
                <p>{product.description}</p>
                <p><strong>Price:</strong> ${product.price}</p>
                <p><strong>Available:</strong> {product.stock} units</p>
                <button className="btn btn-warning" onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>Cart ({cart.length} items)</h5>
            {cart.map((item, idx) => (
              <p key={idx}>{item.name} - ${item.price}</p>
            ))}
            <button className="btn btn-success" onClick={placeOrder}>Place Order</button>
          </div>
        </div>
      )}

      <h4>My Orders</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.productName || mockData.products.find(p => p.id === order.productId)?.name}</td>
              <td>{order.quantity}</td>
              <td>${order.total || order.quantity * mockData.products.find(p => p.id === order.productId)?.price}</td>
              <td><span className="badge bg-warning">{order.status}</span></td>
              <td>{order.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="btn btn-info mt-3" onClick={() => setShowFeedback(!showFeedback)}>Provide Feedback</button>
      {showFeedback && (
        <div className="card mt-3">
          <div className="card-body">
            <textarea className="form-control mb-2" placeholder="Your feedback..." value={feedback} onChange={(e) => setFeedback(e.target.value)}></textarea>
            <button className="btn btn-primary" onClick={submitFeedback}>Submit Feedback</button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminDashboard() {
  const [users] = useState(mockData.users);
  const [orders] = useState(mockData.orders);
  const [products] = useState(mockData.products);

  return (
    <div className="container mt-4">
      <h2>⚙️ Admin Dashboard - Sales & Management</h2>
      <p>Manage Users, Transactions & Platform</p>

      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h3>{users.length}</h3>
              <p>Total Users</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h3>{products.length}</h3>
              <p>Total Products</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <h3>{orders.length}</h3>
              <p>Total Orders</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h3>${orders.reduce((sum, o) => sum + (o.total || 0), 0)}</h3>
              <p>Revenue</p>
            </div>
          </div>
        </div>
      </div>

      <h4>User Management</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td><span className="badge bg-secondary">{user.role}</span></td>
              <td>
                <button className="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Transaction Overview</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Buyer</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{users.find(u => u.id === order.buyerId)?.name}</td>
              <td>{products.find(p => p.id === order.productId)?.name}</td>
              <td>{order.quantity}</td>
              <td><span className="badge bg-warning">{order.status}</span></td>
              <td>{order.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <Link className="navbar-brand" to="/">🌾 AgriValue</Link>
          <div>
            {!user ? (
              <Link className="btn btn-light" to="/login">Login</Link>
            ) : (
              <>
                <span className="text-white me-3">Welcome, {user.name}</span>
                <button className="btn btn-light" onClick={() => setUser(null)}>Logout</button>
              </>
            )}
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/farmer" element={!user ? <Login setUser={setUser} /> : user.role === "farmer" ? <FarmerDashboard user={user} /> : <Login setUser={setUser} />} />
        <Route path="/buyer" element={!user ? <Login setUser={setUser} /> : user.role === "buyer" ? <BuyerDashboard user={user} /> : <Login setUser={setUser} />} />
        <Route path="/admin" element={!user ? <Login setUser={setUser} /> : user.role === "admin" ? <AdminDashboard /> : <Login setUser={setUser} />} />
      </Routes>
    </Router>
  );
}

export default App;
