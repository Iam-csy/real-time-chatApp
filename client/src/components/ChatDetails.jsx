import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./ChatDetails.css";

const ChatDetails = ({ selectedUser }) => {
  const { onlineUsers } = useContext(AuthContext);

  if (!selectedUser) {
    return (
      <div className="chat-details chat-details-empty">
        <p className="chat-details-label">Details</p>
        <p className="chat-details-hint">
          Select a contact to see their profile and status.
        </p>
      </div>
    );
  }

  const isOnline = onlineUsers?.includes(String(selectedUser._id));
  const initial = selectedUser.name
    ? selectedUser.name[0].toUpperCase()
    : "U";

  return (
    <div className="chat-details">
      <p className="chat-details-label">Contact</p>
      <div className="chat-details-profile">
        <div className="chat-details-avatar">{initial}</div>
        <h3>{selectedUser.name}</h3>
        <p className="chat-details-username">@{selectedUser.username}</p>
        <span className={`chat-details-status ${isOnline ? "online" : ""}`}>
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>
    </div>
  );
};

export default ChatDetails;
