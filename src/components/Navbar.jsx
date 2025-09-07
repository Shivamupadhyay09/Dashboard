import React, { useState } from "react";
import useStore from "../store";

export default function Navbar() {
  const searchTerm = useStore(state => state.searchTerm);
  const setSearchTerm = useStore(state => state.setSearchTerm);

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 20px", backgroundColor: "#fff", height: "60px",
      position: "fixed", top: 0, left: 0, width: "100%", borderBottom: "1px solid #e5e7eb", zIndex: 1000
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "13px", color: "#6b7280", cursor: "pointer" }}>Home</span>
        <span style={{ fontSize: "13px", color: "#d1d5db" }}>&gt;</span>
        <span style={{ fontSize: "13px", color: "#1f2937", fontWeight: "500" }}>Dashboard V2</span>
      </div>

      <div style={{ position: "relative", width: "400px", maxWidth: "50%" }}>
        <span style={{
          position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)",
          color: "#9ca3af", fontSize: "14px"
        }}>🔍</span>
        <input
          type="text"
          placeholder="Search widgets, categories..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          style={{
            width: "100%", padding: "8px 16px 8px 40px",
            border: "1px solid #d1d5db", borderRadius: "6px",
            fontSize: "14px", outline: "none"
          }}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div style={{ width: "32px", height: "32px", backgroundColor: "#f3f4f6", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "14px" }}>🔔</div>
        <div style={{ width: "32px", height: "32px", backgroundColor: "#f3f4f6", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "14px" }}>🔄</div>
        <div style={{ width: "32px", height: "32px", backgroundColor: "#e5e7eb", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "16px" }}>👤</div>
      </div>
    </div>
  );
}