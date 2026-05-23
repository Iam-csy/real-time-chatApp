import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import UserList from "../components/UserList";
import ChatWindow from "../components/ChatWindow";
import ChatDetails from "../components/ChatDetails";
import "./ChatPage.css";

const ChatPage = () => {
  const { allUsers, allUser } = useContext(AuthContext);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    if (allUser) allUser();
  }, [allUser]);

  return (
    <div className="chat-page">
      <aside className="chat-sidebar chat-sidebar-left">
        <UserList
          users={allUsers || []}
          selectedUserId={selectedUser?._id}
          onSelectUser={setSelectedUser}
        />
      </aside>

      <main className="chat-main">
        <ChatWindow selectedUser={selectedUser} />
      </main>

      <aside className="chat-sidebar chat-sidebar-right">
        <ChatDetails selectedUser={selectedUser} />
      </aside>
    </div>
  );
};

export default ChatPage;
