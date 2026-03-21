// src/api/chat.js 
import API from "./api";
const API_PREFIX = "/api";
// Get history
export async function getHistory() {
const { data } = await API.get(`${API_PREFIX}/history`);
return data;
}
//CLEAN NEW CHAT
export async function createChat(title = null) {
try {
const payload = title ? { title } : {};
const { data } = await API.post(`${API_PREFIX}/chats`, payload);
console.log("✅ New empty chat created:", data);
return data; // { chat_id, title, updated_at }
  } catch (err) {
console.error("❌ Create chat failed:", err.response?.data || err);
throw err;
  }
}
// Get messages
export async function getChatMessages(chatId) {
const { data } = await API.get(`${API_PREFIX}/${chatId}`);
return data;
}
// Send normal question
export async function askQuestion(question, chatId) {
const { data } = await API.post(`${API_PREFIX}/ask`, {
question,
chat_id: chatId,
  });
return data;
}