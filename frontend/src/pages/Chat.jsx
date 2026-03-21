// src/pages/Chat.jsx
import { useState, useEffect, useRef } from "react";
import { askQuestion, getChatMessages } from "../api/chat"; 
import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";
function Chat({ selectedChat, onRefreshSidebar }) { 
const [messages, setMessages] = useState([]);
const [input, setInput] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const bottomRef = useRef(null);
const abortControllerRef = useRef(null);
// Scroll to bottom when messages or loading changes
useEffect(() => {
bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);
// Load messages when selectedChat changes
useEffect(() => {
if (selectedChat) {
loadMessages(selectedChat);
    } else {
setMessages([]); // new/empty chat
setError(null);
    }
// Cleanup abort controller on unmount or chat change
return () => {
if (abortControllerRef.current) {
abortControllerRef.current.abort();
      }
    };
  }, [selectedChat]);
const loadMessages = async (chatId) => {
try {
setLoading(true);
setError(null);
const data = await getChatMessages(chatId); // ← use the API function
setMessages(data || []);
    } catch (err) {
console.error("Load messages error:", err);
setError("Could not load previous messages. Please try again.");
    } finally {
setLoading(false);
    }
  };
const sendMessage = async () => {
const trimmed = input.trim();
if (!trimmed || loading || !selectedChat) return;
const userMsg = { role: "user", content: trimmed };
setMessages(prev => [...prev, userMsg]);
setInput("");
setLoading(true);
setError(null);
// Optimistic assistant placeholder
setMessages(prev => [...prev, { role: "assistant", content: "" }]);
try {
const response = await askQuestion(trimmed, selectedChat);
setMessages(prev => {
const copy = [...prev];
copy[copy.length - 1].content = response.answer || "";
return copy;
    });
  } catch (err) {
setError("Failed to get response");
setMessages(prev => prev.slice(0, -1)); // remove placeholder
  } finally {
setLoading(false);
  }
};

return (
<div className="d-flex flex-column h-100 p-3 p-md-4 bg-dark text-light">
<div className="flex-grow-1 overflow-auto pe-2">
{messages.length === 0 && !loading && (
<div className="text-center text-muted mt-5 pt-5">
<h4>Welcome to your Health AI Assistant</h4>
<p>
              Ask anything about symptoms, conditions, nutrition, wellness, or general health questions.
<br />
<p
    className="text-danger mb-0"
    style={{ fontSize: "0.95rem", lineHeight: 1.6, fontWeight: 500 }}
  >
    This is <strong>not medical advice</strong>. Always consult a qualified doctor
    for personal health concerns.
  </p>
</p>
</div>
        )}
{messages.map((msg, index) => (
<MessageBubble
key={`${msg.role}-${index}`}
role={msg.role}
content={msg.content}
isLast={index === messages.length - 1 && msg.role === "assistant" && loading}
/>
        ))}
{loading && messages.length > 0 && messages[messages.length - 1].role === "assistant" && (
<div className="d-flex justify-content-start mb-4">
<div className="rounded-message-assistant typing-indicator">
<div className="typing-dot" />
<div className="typing-dot" />
<div className="typing-dot" />
</div>
</div>
        )}
{error && <div className="alert alert-danger text-center my-3">{error}</div>}
<div ref={bottomRef} />
</div>
<ChatInput
input={input}
setInput={setInput}
sendMessage={sendMessage}
disabled={loading || !selectedChat}
/>
</div>
  );
}
export default Chat;