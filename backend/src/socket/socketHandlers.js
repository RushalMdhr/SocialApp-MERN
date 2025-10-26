import { Server } from "socket.io";
import { onlineUsers } from "./onlineUsers.js";

export const setupSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:5173",
      credentials: true,
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("addUser", (userId) => {
      if (!userId) return;
      onlineUsers.set(userId, socket.id);
      io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    });

    socket.on("joinRoom", (roomId) => {
      if (!roomId) return;
      console.log('joining room',roomId)
      socket.join(roomId);
    });

    socket.on("sendMessage", (data) => {
      if (data.roomId) {
        io.to(data.roomId).emit("receiveMessage", data);
      } else if (data.toUserId) {
        const targetSocketId = onlineUsers.get(data.toUserId);
        if (targetSocketId) {
          io.to(targetSocketId).emit("receiveMessage", data);
        }
      }
    });

    socket.on("typing", (data) => {
      if (data.roomId) {
        socket.to(data.roomId).emit("typing", data);
      } else if (data.toUserId) {
        const targetSocketId = onlineUsers.get(data.toUserId);
        if (targetSocketId) socket.to(targetSocketId).emit("typing", data);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
      for (const [userId, sId] of onlineUsers.entries()) {
        if (sId === socket.id) {
          onlineUsers.delete(userId);
          break;
        }
      }
      io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    });
  });
};
