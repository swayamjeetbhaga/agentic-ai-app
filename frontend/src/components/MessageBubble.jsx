// src/components/MessageBubble.jsx
export default function MessageBubble({ role, content }) {
  return (
    <div style={{
      textAlign: role === "user" ? "right" : "left",
      margin: "10px"
    }}>
      <span style={{
        background: role === "user" ? "#007bff" : "#ddd",
        color: role === "user" ? "#fff" : "#000",
        padding: "10px",
        borderRadius: "10px"
      }}>
        {content}
      </span>
    </div>
  );
}