import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8112/api/products";

function UpdateProduct() {

  const [id,setId] = useState("");
  const [product,setProduct] = useState({
    name:"",
    category:"",
    price:"",
    stock:""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const updateProduct = () => {

    axios.put(`${API_URL}/update/${id}`,product)
      .then(()=>{
        alert("Product Updated Successfully");
      })
      .catch(err => console.log(err));
  };

  return(

    <div className="container mt-4">

      <h2>Update Product</h2>

      <input
      className="form-control mb-2"
      placeholder="Product ID"
      onChange={(e)=>setId(e.target.value)}
      />

      <input
      className="form-control mb-2"
      name="name"
      placeholder="Product Name"
      onChange={handleChange}
      />

      <input
      className="form-control mb-2"
      name="category"
      placeholder="Category"
      onChange={handleChange}
      />

      <input
      className="form-control mb-2"
      name="price"
      placeholder="Price"
      onChange={handleChange}
      />

      <input
      className="form-control mb-2"
      name="stock"
      placeholder="Stock"
      onChange={handleChange}
      />

      <button className="btn btn-primary" onClick={updateProduct}>
        Update Product
      </button>

    </div>
  );
}

export default UpdateProduct;