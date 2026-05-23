import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./UserList.css";

const UserList = ({ users, selectedUserId, onSelectUser }) => {
  const { user: currentUser, logout, onlineUsers } = useContext(AuthContext);

  return (
    <div className="user-list">
      <header className="user-list-top">
        <span className="user-list-logo">PulseChat</span>
        {currentUser && (
          <button className="user-list-logout" onClick={logout} type="button">
            Logout
          </button>
        )}
      </header>

      {currentUser && (
        <div className="user-list-me">
          <div className="user-avatar">{currentUser.name[0]?.toUpperCase() || "U"}</div>
          <div>
            <p className="user-list-me-name">{currentUser.name}</p>
            <p className="user-list-me-user">@{currentUser.username}</p>
          </div>
        </div>
      )}

      <p className="user-list-heading">Messages</p>

      <ul className="user-list-items">
        {users.map((user) => {
          const isSelected = selectedUserId === user._id;
          const isOnline = onlineUsers?.includes(String(user._id));

          return (
            <li key={user._id}>
              <button
                type="button"
                className={`user-list-item ${isSelected ? "active" : ""}`}
                onClick={() => onSelectUser?.(user)}
              >
                <div className="user-avatar user-avatar-sm">
                  {user.name?.[0]?.toUpperCase() || "U"}
                  {isOnline && <span className="user-online-dot" />}
                </div>
                <div className="user-list-item-text">
                  <span className="user-list-item-name">{user.name}</span>
                  <span className="user-list-item-meta">
                    {isOnline ? "Online" : "Offline"}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
        {users.length === 0 && (
          <li className="user-list-empty">No other users yet</li>
        )}
      </ul>
    </div>
  );
};

export default UserList;
