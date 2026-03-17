// src/pages/Chat.jsx
import { useState, useEffect, useRef } from "react";
import API from "../api/api";
import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";

export default function Chat() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState(null);

  const bottomRef = useRef(null);

  // Create session
  useEffect(() => {
    API.post("/api/create-session").then(res => {
      setSessionId(res.data.session_id);
    });
  }, []);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {

    if (!input) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);

    setInput("");

    const res = await API.post("/api/ask", {
      question: input,
      session_id: sessionId
    });

    const aiMsg = {
      role: "assistant",
      content: res.data.answer
    };

    setMessages(prev => [...prev, aiMsg]);
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} />
        ))}
        <div ref={bottomRef} />
      </div>

      <ChatInput input={input} setInput={setInput} sendMessage={sendMessage} />

    </div>
  );
}