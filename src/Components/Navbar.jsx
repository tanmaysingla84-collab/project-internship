import React from "react";
// import Search from "./Search";
const Navbar = ({ cart, showCart, setShowCart, search, setSearch }) => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: "lightblue",
        padding: "10px",
      }}
    >
      <h2>Logo</h2>

      <div
        style={{
          display: "flex",
          alignItems: "centre",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {/* <Search /> */}
        <input
          type="text"
          placeholder="Search..."
          style={{
            padding: "20px 50px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            marginRight: "1000px",
            marginBottom: "5px",
          }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <a href="#home">Home</a>
        <a href="#About">About</a>
        <a href="#contact">Contact</a>
        <button
          onClick={() => setShowCart(!showCart)}
          style={{
            padding: "10px",
            backgroundColor: "#ADD8E6",
            color: "blue",
            border: "none",
            borderRadius: "5px",
            marginBottom: "50px",
          }}
        >
          Cart ({cart.length})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
