import React from "react";
import { Link } from "react-router-dom";

const Logout = () => {
  return (
    <div
      style={{
        backgroundImage:
          "url('https://zefirka.club/wallpapers/uploads/posts/2023-03/1679136932_zefirka-club-p-fon-dlya-afishi-pinterest-29.jpg')",
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, sans-serif",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          width: "600px",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          background: "rgba(255,255,255,0.9)",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "28px", marginBottom: "15px", color: "#c79081" }}>
          You have been logged out
        </h1>
        <p style={{ fontSize: "16px", color: "#555", marginBottom: "25px" }}>
          Thank you for visiting Artora. We hope to see you again soon!
        </p>

        <Link
          to="/login"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            backgroundColor: "#c79081",
            color: "#fff",
            borderRadius: "8px",
            fontSize: "16px",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#b57b6b")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#c79081")}
        >
          Back to Login
        </Link>

        <br />
        <Link
          to="/profile"
          style={{
            display: "inline-block",
            marginTop: "15px",
            fontSize: "14px",
            color: "#c79081",
            textDecoration: "underline",
          }}>
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default Logout;