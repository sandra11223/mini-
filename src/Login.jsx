import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit=(e)=>{
    e.preventDefault();
    alert(`Email: ${email}Password:${password}`);
  };

  return (
   <div
  style={{
    backgroundImage:
      "url('https://img.freepik.com/free-vector/abstract-watercolor-background_23-2149038179.jpg?semt=ais_hybrid&w=740&q=80')",
    height: "100vh",
    width: "100vw",               
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif",
    backgroundSize: "cover",      
    backgroundPosition: "center", 
    backgroundRepeat: "no-repeat" 
  }}>

      <div
        style={{
          display: "flex",
          width: "800px",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        }}>
        <div
          style={{
            width: "50%",
            background: "linear-gradient(135deg, #c79081, #dfa579)",
            color: "#fff",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }} >
          <h1 style={{ fontSize: "28px", marginBottom: "15px" }}>
            Welcome Back!
          </h1>
          <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
            Login to explore beautiful handmade crafts created with love and care.
          </p>
        </div>
        <div style={{ width: "50%", padding: "40px" }}>
          <h2 style={{
              marginBottom: "25px",
              color: "#",
              textAlign: "center",fontSize: 23,fontWeight: "bold"
            }}>
            User Login
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "14px", color: "#555" }}>
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "6px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />
            </div>

            <div style={{ marginBottom: "25px" }}>
              <label style={{ fontSize: "14px", color: "#555" }}>
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "6px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          <Link to="/logout
          ">
  <button
    type="submit"
    style={{
      width: "100%",
      padding: "12px",
      backgroundColor: "#c79081",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.3s",
    }}
    onMouseOver={(e) => (e.target.style.backgroundColor = "#b57b6b")}
    onMouseOut={(e) => (e.target.style.backgroundColor = "#c79081")}
  >
    Login
  </button>
</Link>
          </form>

          <p
            style={{
              textAlign: "center",
              marginTop: "20px",
              fontSize: "14px",
            }}>
            <p>
  New here?{" "}
  <Link to="/signup">
    <span style={{ color: "#c79081", cursor: "pointer" }}>
      Create Account
    </span>
  </Link>
</p>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
