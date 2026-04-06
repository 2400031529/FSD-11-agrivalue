import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8112/api/products";

const CATEGORIES = ["Vegetables", "Fruits", "Grains", "Dairy", "Spices", "Pulses", "Oils", "Other"];
const EMOJIS = ["🌾", "🍅", "🥕", "🌽", "🍎", "🥦", "🧅", "🫚", "🌶️", "🫘", "🥛", "📦"];

const emptyForm = { name: "", category: "", price: "", stock: "", description: "", unit: "kg", image: "📦" };

function StatCard({ icon, label, value, color }) {
  return (
    <div className="col-6 col-md-3">
      <div className="stat-card" style={{ background: color }}>
        <div style={{ fontSize: "2rem" }}>{icon}</div>
        <h2>{value}</h2>
        <p>{label}</p>
      </div>
    </div>
  );
}

function Farmer() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchProducts();
    // Mock orders for demo
    setOrders([
      { id: 1001, product: "Wheat Flour", buyer: "Suresh Traders", qty: 50, total: 2500, status: "Pending", date: "2025-01-10" },
      { id: 1002, product: "Organic Rice", buyer: "Global Foods", qty: 100, total: 8000, status: "Shipped", date: "2025-01-09" },
      { id: 1003, product: "Turmeric Powder", buyer: "Spice World", qty: 20, total: 3000, status: "Delivered", date: "2025-01-08" },
    ]);
  }, []);

  const fetchProducts = () => {
    setLoading(true);
    axios.get(`${API_URL}/all`)
      .then(res => setProducts(res.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = () => {
    if (!form.name || !form.price || !form.stock) {
      showToast("Please fill all required fields", "danger"); return;
    }
    const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
    const req = editId
      ? axios.put(`${API_URL}/update/${editId}`, payload)
      : axios.post(`${API_URL}/add`, payload);

    req.then(() => {
      showToast(editId ? "Product updated!" : "Product added!");
      fetchProducts();
      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
    }).catch(() => showToast("Failed to save product", "danger"));
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, category: p.category, price: p.price, stock: p.stock, description: p.description || "", unit: p.unit || "kg", image: p.image || "📦" });
    setEditId(p.id);
    setShowForm(true);
    setActiveTab("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this product?")) return;
    axios.delete(`${API_URL}/delete/${id}`)
      .then(() => { showToast("Product deleted"); fetchProducts(); })
      .catch(() => showToast("Delete failed", "danger"));
  };

  const filtered = products.filter(p =>
    (filterCat === "All" || p.category === filterCat) &&
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === "Pending").length;

  const statusBadge = (s) => {
    const map = { Pending: "warning", Shipped: "info", Delivered: "success" };
    return <span className={`badge bg-${map[s] || "secondary"}`}>{s}</span>;
  };

  return (
    <div style={{ background: "#f5f7f0", minHeight: "100vh" }}>
      {/* Toast */}
      {toast && (
        <div className={`alert alert-${toast.type} position-fixed top-0 end-0 m-3`} style={{ zIndex: 9999, minWidth: 260 }}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1b4332, #2d6a4f)", color: "white", padding: "32px 0 24px" }}>
        <div className="container">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <div>
              <h2 className="fw-bold mb-1">👨‍🌾 Farmer Dashboard</h2>
              <p className="mb-0" style={{ opacity: 0.8 }}>Manage your products, track orders & grow your farm business</p>
            </div>
            <button className="btn btn-light fw-semibold" onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); setActiveTab("products"); }}>
              + Add Product
            </button>
          </div>

          {/* Tabs */}
          <div className="d-flex gap-2 mt-4 flex-wrap">
            {[["dashboard", "📊 Dashboard"], ["products", "📦 My Products"], ["orders", "🧾 Orders"]].map(([key, label]) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`btn btn-sm px-4 ${activeTab === key ? "btn-light fw-bold" : "btn-outline-light"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-4">

        {/* ── DASHBOARD TAB ── */}
        {activeTab === "dashboard" && (
          <>
            <div className="row g-3 mb-4">
              <StatCard icon="📦" label="Total Products" value={products.length} color="#2d6a4f" />
              <StatCard icon="🧾" label="Total Orders" value={orders.length} color="#f4a261" />
              <StatCard icon="⏳" label="Pending Orders" value={pendingOrders} color="#e76f51" />
              <StatCard icon="💰" label="Total Revenue" value={`₹${totalRevenue.toLocaleString("en-IN")}`} color="#457b9d" />
            </div>

            <div className="row g-4">
              {/* Recent Orders */}
              <div className="col-md-7">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <h5 className="section-title">Recent Orders</h5>
                    <table className="table table-hover mb-0">
                      <thead className="table-light">
                        <tr><th>Order</th><th>Product</th><th>Buyer</th><th>Total</th><th>Status</th></tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map(o => (
                          <tr key={o.id}>
                            <td>#{o.id}</td>
                            <td>{o.product}</td>
                            <td>{o.buyer}</td>
                            <td>₹{o.total.toLocaleString("en-IN")}</td>
                            <td>{statusBadge(o.status)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="col-md-5">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="section-title">💡 Quick Tips</h5>
                    {[
                      ["📸", "Add clear product images to attract more buyers"],
                      ["💲", "Price competitively — check market rates regularly"],
                      ["📦", "Keep stock updated to avoid order cancellations"],
                      ["⭐", "Respond to buyer feedback to build trust"],
                    ].map(([icon, tip], i) => (
                      <div key={i} className="d-flex gap-2 mb-3">
                        <span style={{ fontSize: "1.3rem" }}>{icon}</span>
                        <small className="text-muted">{tip}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── PRODUCTS TAB ── */}
        {activeTab === "products" && (
          <>
            {/* Add / Edit Form */}
            {showForm && (
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="section-title">{editId ? "✏️ Edit Product" : "➕ Add New Product"}</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Product Name *</label>
                      <input className="form-control" placeholder="e.g. Organic Wheat Flour" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Category *</label>
                      <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                        <option value="">Select category</option>
                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Price (₹) *</label>
                      <input className="form-control" type="number" placeholder="0.00" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Stock *</label>
                      <input className="form-control" type="number" placeholder="Quantity" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Unit</label>
                      <select className="form-select" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}>
                        {["kg", "g", "litre", "piece", "dozen", "quintal"].map(u => <option key={u}>{u}</option>)}
                      </select>
                    </div>
                    <div className="col-md-8">
                      <label className="form-label fw-semibold">Description</label>
                      <textarea className="form-control" rows={2} placeholder="Brief product description..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Icon Emoji</label>
                      <div className="d-flex flex-wrap gap-1 mb-2">
                        {EMOJIS.map(e => (
                          <span key={e} onClick={() => setForm({ ...form, image: e })}
                            style={{ fontSize: "1.5rem", cursor: "pointer", padding: "2px 4px", borderRadius: 6, background: form.image === e ? "#d8f3dc" : "transparent" }}>
                            {e}
                          </span>
                        ))}
                      </div>
                      <input className="form-control" placeholder="Or type emoji" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
                    </div>
                  </div>
                  <div className="d-flex gap-2 mt-3">
                    <button className="btn btn-success px-4" onClick={handleSave}>{editId ? "Update Product" : "Save Product"}</button>
                    <button className="btn btn-outline-secondary" onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }}>Cancel</button>
                  </div>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="d-flex gap-2 flex-wrap mb-3 align-items-center">
              <input className="form-control" style={{ maxWidth: 240 }} placeholder="🔍 Search products..." value={search} onChange={e => setSearch(e.target.value)} />
              <select className="form-select" style={{ maxWidth: 180 }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                <option value="All">All Categories</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <span className="text-muted ms-auto small">{filtered.length} product(s)</span>
            </div>

            {/* Product Grid */}
            {loading ? (
              <div className="text-center py-5"><div className="spinner-border text-success" /></div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <div style={{ fontSize: "3rem" }}>🌱</div>
                <p>No products found. Add your first product!</p>
                <button className="btn btn-success" onClick={() => setShowForm(true)}>+ Add Product</button>
              </div>
            ) : (
              <div className="row g-3">
                {filtered.map(p => (
                  <div key={p.id} className="col-md-4 col-sm-6">
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <span style={{ fontSize: "2.5rem" }}>{p.image || "📦"}</span>
                          <span className="badge" style={{ background: "#d8f3dc", color: "#1b4332" }}>{p.category}</span>
                        </div>
                        <h5 className="mb-1">{p.name}</h5>
                        <p className="text-muted small mb-2">{p.description}</p>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <span className="fw-bold text-success fs-5">₹{parseFloat(p.price).toLocaleString("en-IN")}<small className="text-muted fw-normal fs-6">/{p.unit || "kg"}</small></span>
                          <span className="text-muted small">Stock: {p.stock}</span>
                        </div>
                        <div className="d-flex gap-2">
                          <button className="btn btn-outline-success btn-sm flex-fill" onClick={() => handleEdit(p)}>✏️ Edit</button>
                          <button className="btn btn-outline-danger btn-sm flex-fill" onClick={() => handleDelete(p.id)}>🗑️ Delete</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ── ORDERS TAB ── */}
        {activeTab === "orders" && (
          <>
            <div className="row g-3 mb-4">
              {[["All", orders.length, "#2d6a4f"], ["Pending", orders.filter(o => o.status === "Pending").length, "#f4a261"],
                ["Shipped", orders.filter(o => o.status === "Shipped").length, "#457b9d"],
                ["Delivered", orders.filter(o => o.status === "Delivered").length, "#52b788"]].map(([label, val, color]) => (
                <div className="col-6 col-md-3" key={label}>
                  <div className="stat-card" style={{ background: color }}>
                    <h2>{val}</h2><p>{label} Orders</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="section-title">Order History</h5>
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead className="table-light">
                      <tr><th>Order ID</th><th>Product</th><th>Buyer</th><th>Qty</th><th>Total</th><th>Status</th><th>Date</th></tr>
                    </thead>
                    <tbody>
                      {orders.map(o => (
                        <tr key={o.id}>
                          <td><strong>#{o.id}</strong></td>
                          <td>{o.product}</td>
                          <td>{o.buyer}</td>
                          <td>{o.qty}</td>
                          <td className="text-success fw-semibold">₹{o.total.toLocaleString("en-IN")}</td>
                          <td>{statusBadge(o.status)}</td>
                          <td className="text-muted">{o.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Farmer;
