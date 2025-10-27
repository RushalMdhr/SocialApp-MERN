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

    socket.on("join_room", (chatId) => {
      if (!chatId) return;
      console.log("Room___Joined : ", chatId);
      socket.join(chatId);
    });

    // socket.on("testEventClient", (data) => {
    //   socket.broadcast.emit("testEventServer", data);
    // });

    socket.on("client_message", (data) => {
      console.log("to room:", data.chatId, "message:", data.text);
      io.to(data.chatId).emit("server_message", data); // Emit to specific room
    });
    // socket.on("sendMessage", (data) => {
    //   if (data.chatId) {
    //     console.log('to room : ',data.chatId,'message',data.message)
    //     io.to(data.chatId).emit("receiveMessage", data);
    //   } else if (data.toUserId) {
    //     const targetSocketId = onlineUsers.get(data.toUserId);
    //     if (targetSocketId) {
    //       io.to(targetSocketId).emit("receiveMessage", data);
    //     }
    //   }
    // });

    socket.on("typing", (data) => {
      if (data.chatId) {
        socket.to(data.chatId).emit("typing", data);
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
