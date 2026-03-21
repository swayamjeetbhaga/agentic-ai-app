import { useEffect, useState } from "react";
import { getHistory, createChat } from "../api/chat"; 
import { Offcanvas } from "react-bootstrap";

function Sidebar({
  onSelectChat,
  show,
  onClose,
  selectedChat,
  onNewChat,          
  refreshTrigger,     
}) {
  const [chats, setChats] = useState([]);

  const loadChats = async () => {
    try {
      const data = await getHistory();
      const sortedChats = Array.isArray(data)
        ? data.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        : [];
      setChats(sortedChats);

      if (!selectedChat && sortedChats.length > 0) {
        onSelectChat(sortedChats[0].id);
      }
    } catch (err) {
      console.error("Failed to load chat history:", err);
      setChats([]);
    }
  };

  useEffect(() => {
    loadChats();
  }, [refreshTrigger]); 

  const handleNewChatClick = () => {
  console.log("[Sidebar] + New Chat button pressed");
  if (onNewChat) {
    console.log("[Sidebar] Calling onNewChat prop");
    onNewChat();
  } else {
    console.error("[Sidebar] onNewChat prop is MISSING!");
  }
  if (onClose) {
    console.log("[Sidebar] Closing mobile sidebar");
    onClose();
  }
  };

  const sidebarContent = (
    <div className="d-flex flex-column h-100 bg-dark-custom text-light p-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="mb-0">Health AI</h5>
        <button className="btn btn-sm btn-outline-light" onClick={handleNewChatClick}>
          + New Chat
        </button>
      </div>

      <div className="flex-grow-1 overflow-auto">
        {chats.length === 0 ? (
          <small className="text-muted-custom">No previous chats yet</small>
        ) : (
          chats.map((chat) => (
            <div
              key={chat.id}
              className={`p-3 rounded mb-2 hover-bg-dark ${chat.id === selectedChat ? "bg-selected" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => {
                onSelectChat(chat.id);
                if (onClose) onClose();
              }}
            >
              <div className="fw-medium">
                {chat.title || "New conversation"}
              </div>
              <small className="text-muted-custom">
                {chat.updated_at
                  ? new Date(chat.updated_at).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })
                  : "No date"}
              </small>
            </div>
          ))
        )}
      </div>

      <button
        className="btn btn-outline-danger mt-auto"
        onClick={() => {
          if (window.confirm("Log out?")) {
            localStorage.removeItem("token");
            window.location.href = "/";
          }
        }}
      >
        Logout
      </button>
    </div>
  );

  if (show !== undefined) {
    return (
      <Offcanvas show={show} onHide={onClose} placement="start" className="bg-darker">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">{sidebarContent}</Offcanvas.Body>
      </Offcanvas>
    );
  }

  return <div style={{ width: "280px", minWidth: "280px", height: "100vh" }}>{sidebarContent}</div>;
}

export default Sidebar;