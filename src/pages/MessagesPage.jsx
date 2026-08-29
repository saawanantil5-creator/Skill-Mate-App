import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMessages, getChatHistory, sendMessage } from "../services/api";
import { Send } from "lucide-react";
import "../styles/messages.css";

const MessagesPage = () => {
  const { id: selectedUserId } = useParams();
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [selectedChat, setSelectedChat] = useState(selectedUserId || null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const data = await getMessages();
      setMessages(data);
      if (data.length > 0 && !selectedChat) {
        setSelectedChat(data[0].senderId);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedChat) {
      fetchChatHistory();
    }
  }, [selectedChat]);

  const fetchChatHistory = async () => {
    try {
      const history = await getChatHistory(selectedChat);
      setChatHistory(history);
    } catch (error) {
      console.error("Error fetching chat history:", error);
    }
  };

  const handleSendMessage = async () => {
    if (newMessage.trim() && selectedChat) {
      try {
        const msg = await sendMessage(selectedChat, newMessage);
        setChatHistory([...chatHistory, msg]);
        setNewMessage("");
      } catch (error) {
        console.error("Error sending message:", error);
      }
    }
  };

  return (
    <div className="messages-container">
      <div className="messages-sidebar">
        <h2>Messages</h2>
        <div className="message-list">
          {loading ? (
            <p>Loading...</p>
          ) : (
            messages.map(msg => (
              <div
                key={msg.id}
                className={`message-item ${selectedChat === msg.senderId ? "active" : ""}`}
                onClick={() => setSelectedChat(msg.senderId)}
              >
                <img src={msg.senderAvatar} alt={msg.senderName} />
                <div className="message-preview">
                  <h4>{msg.senderName}</h4>
                  <p>{msg.lastMessage.substring(0, 50)}...</p>
                </div>
                {msg.unreadCount > 0 && (
                  <span className="unread-badge">{msg.unreadCount}</span>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="chat-window">
        {selectedChat && messages.find(m => m.senderId === selectedChat) && (
          <>
            <div className="chat-header">
              <h3>{messages.find(m => m.senderId === selectedChat)?.senderName}</h3>
            </div>

            <div className="chat-messages">
              {chatHistory.map(msg => (
                <div key={msg.id} className={`message-bubble ${msg.isOwn ? "own" : "other"}`}>
                  <p>{msg.text}</p>
                  <span className="message-time">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="chat-input">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type a message..."
                className="input-field"
              />
              <button onClick={handleSendMessage} className="send-btn">
                <Send size={20} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;
