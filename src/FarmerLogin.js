import React, { useState } from "react";

function FarmerLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const farmer = {
      email: email,
      password: password
    };

    fetch("http://localhost:8112/api/farmers/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(farmer)
    })
      .then(res => res.json())
      .then(data => {
        alert("Login Successful");
      });
  };

  return (
    <div>

      <h2>Farmer Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default FarmerLogin;