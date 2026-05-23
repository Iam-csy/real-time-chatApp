import { useEffect, useState, useRef, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./ChatWindow.css";

const ChatWindow = ({ selectedUser }) => {
  const { user: currentUser, socket, onlineUsers } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const isOnline =
    selectedUser && onlineUsers?.includes(String(selectedUser._id));

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  useEffect(() => {
    if (socket && selectedUser) {
      setMessages([
        {
          text: `Chat with ${selectedUser.name}`,
          isSystem: true,
        },
      ]);

      const handlePrivateMessage = (data) => {
        if (String(data.senderId) === String(selectedUser._id)) {
          setMessages((prev) => [
            ...prev,
            {
              text: data.text,
              isSender: false,
              time: formatTime(data.time),
            },
          ]);
        }
      };

      socket.on("receivePrivateMessage", handlePrivateMessage);
      return () => socket.off("receivePrivateMessage", handlePrivateMessage);
    }
  }, [socket, selectedUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedUser) return;

    socket?.emit("sendPrivateMessage", {
      senderId: String(currentUser._id),
      receiverId: String(selectedUser._id),
      text: inputText,
    });

    setMessages((prev) => [
      ...prev,
      { text: inputText, isSender: true, time: formatTime(new Date()) },
    ]);
    setInputText("");
  };

  if (!selectedUser) {
    return (
      <div className="chat-empty">
        <p className="chat-empty-title">Select a conversation</p>
        <p className="chat-empty-text">
          Choose someone from the left to start messaging.
        </p>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <header className="chat-window-header">
        <div className="chat-window-header-user">
          <div className="chat-header-avatar">
            {selectedUser.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <h2>{selectedUser.name}</h2>
            <span className={isOnline ? "status-online" : "status-offline"}>
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      </header>

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-msg ${msg.isSystem ? "system" : msg.isSender ? "sent" : "received"}`}
          >
            <p>{msg.text}</p>
            {msg.time && <time>{msg.time}</time>}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-compose" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Type a message..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatWindow;
