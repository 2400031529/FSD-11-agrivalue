import React, { useEffect, useState } from "react";

function ProductList() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:8112/api/products/all")
      .then(response => response.json())
      .then(data => {
        setProducts(data);
      })
      .catch(error => console.error("Error fetching products:", error));
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    alert(product.name + " added to cart 🛒");
  };

  return (
    <div className="container mt-4">

      <h2>Available Products</h2>

      <input
        type="text"
        placeholder="Search product..."
        className="form-control mb-3"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">

        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map(product => (

            <div className="col-md-4" key={product.id}>

              <div className="card p-3 mb-3 shadow">

                <h4>{product.name}</h4>

                <p><b>Farmer:</b> {product.farmer_name}</p>

                <p><b>Price:</b> ₹{product.price}</p>

                <p><b>Quantity:</b> {product.quantity} kg</p>

                <button
                  className="btn btn-success"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart 🛒
                </button>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default ProductList;