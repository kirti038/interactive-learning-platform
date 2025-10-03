import React from "react";

export default function ContentCard({ content }) {
  if (!content) return null; // Safeguard if content is undefined

  const { title, body, author } = content;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        margin: "10px 0",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
      }}
    >
      <h3 style={{ marginBottom: "10px", color: "#333" }}>{title || "Untitled"}</h3>
      <p style={{ marginBottom: "10px", color: "#555" }}>
        {body ? body.substring(0, 100) + (body.length > 100 ? "..." : "") : "No description available"}
      </p>
      <small style={{ color: "#999" }}>
        By {author?.name || "Unknown Author"}
      </small>
    </div>
  );
}
