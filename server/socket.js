import { Server } from "socket.io";
import { getCorsOrigin } from "./config/env.js";

const userSocketMap = {};

export const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: getCorsOrigin(),
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId
      ? String(socket.handshake.query.userId)
      : null;
    console.log(`User connected: socket.id=${socket.id}, userId=${userId}`);

    if (userId && userId !== "undefined") {
      userSocketMap[userId] = socket.id;
      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    }

    socket.on("sendPrivateMessage", (data) => {
      const { senderId, receiverId, text } = data;
      console.log(`Private Message from ${senderId} to ${receiverId}: ${text}`);

      const receiverSocketId = userSocketMap[receiverId];

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receivePrivateMessage", {
          senderId,
          text,
          time: new Date(),
        });
      }
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: socket.id=${socket.id}, userId=${userId}`);
      if (userId && userId !== "undefined") {
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
      }
    });
  });

  return io;
};
