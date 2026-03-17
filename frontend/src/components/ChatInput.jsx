// src/components/ChatInput.jsx
export default function ChatInput({ input, setInput, sendMessage }) {
  return (
    <div style={{ display: "flex" }}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ flex: 1 }}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}