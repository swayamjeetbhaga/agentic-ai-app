import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Chat from "./Chat";
import { createChat } from "../api/chat"; 
function Dashboard() {
const [selectedChat, setSelectedChat] = useState(null);
const [showSidebar, setShowSidebar] = useState(false);
const [refreshTrigger, setRefreshTrigger] = useState(0); 

useEffect(() => {
if (selectedChat === null) {
// You could fetch first chat here, but we let Sidebar handle the list
    }
  }, []);
const handleNewChat = async () => {
try {
const newChat = await createChat();
setSelectedChat(newChat.chat_id);
setRefreshTrigger(prev => prev + 1);
setShowSidebar(false); 
  } catch (err) {
console.error(err);
alert("Failed to create new chat");
  }
  };
return (
<div className="d-flex vh-100 bg-darker overflow-hidden">
{/* Desktop sidebar */}
<div className="d-none d-md-block">
<Sidebar
onSelectChat={setSelectedChat}
selectedChat={selectedChat}
onNewChat={handleNewChat} // ← pass down handler
refreshTrigger={refreshTrigger} // ← pass down to force reload
/>
</div>
{/* Mobile toggle */}
<button
className="btn btn-dark position-fixed top-0 start-0 m-3 d-md-none z-3"
onClick={() => setShowSidebar(true)}
>
        ☰
</button>
{/* Mobile sidebar offcanvas */}
<Sidebar
show={showSidebar}
onClose={() => setShowSidebar(false)}
onSelectChat={setSelectedChat}
selectedChat={selectedChat}
onNewChat={handleNewChat}
refreshTrigger={refreshTrigger}
/>
{/* Main chat area */}
<div className="flex-grow-1 d-flex flex-column">
<Chat
selectedChat={selectedChat}
onRefreshSidebar={() => setRefreshTrigger(prev => prev + 1)}
/>
</div>
</div>
  );
}
export default Dashboard;