import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import cookieParser from 'cookie-parser';

import http from "http";

dotenv.config();
const app = express();
connectDB();
// Security middleware
app.use(helmet());
app.use(express.json({ limit: "10mb" }));
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
app.use(cookieParser());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

import userRoutes from "./routes/userRotues.js"
import conversationRoutes from "./routes/conversationRoutes.js"
import messageRoutes from "./routes/messageRoutes.js"
import { startServer } from "./utils/portHandler.js";
import { setupSocket } from "./socket/socketHandlers.js";

app.use("/api/users",userRoutes)
app.use("/api/conversations",conversationRoutes)
app.use("/api/messages",messageRoutes)

// Create HTTP server and attach socket.io
const httpServer = http.createServer(app);

// Setup socket
setupSocket(httpServer);

// Start server
const startPort = process.env.PORT || 5000;
startServer(httpServer, startPort);



// ______________________________________________________This is the end _______________________________

// // Simple in-memory mapping of userId -> socketId (for demo/POC)
// const onlineUsers = new Map();

// io.on("connection", (socket) => {
//   console.log("A user connected:", socket.id);

//   // register user to socket
//   socket.on("addUser", (userId) => {
//     if (!userId) return;
//     onlineUsers.set(userId, socket.id);
//     // broadcast updated online user list (optional)
//     io.emit("onlineUsers", Array.from(onlineUsers.keys()));
//   });

//   // join a room (chat between users or group)
//   socket.on("joinRoom", (roomId) => {
//     if (!roomId) return;
//     socket.join(roomId);
//   });

//   // handle sending messages
//   socket.on("sendMessage", (data) => {
//     // data: { toUserId?, roomId?, fromUserId, text, meta }
//     if (data.roomId) {
//       // emit to room
//       io.to(data.roomId).emit("receiveMessage", data);
//     } else if (data.toUserId) {
//       const targetSocketId = onlineUsers.get(data.toUserId);
//       if (targetSocketId) {
//         io.to(targetSocketId).emit("receiveMessage", data);
//       }
//     }
//   });

//   socket.on("typing", (data) => {
//     // data: { roomId? | toUserId, fromUserId }
//     if (data.roomId) {
//       socket.to(data.roomId).emit("typing", data);
//     } else if (data.toUserId) {
//       const targetSocketId = onlineUsers.get(data.toUserId);
//       if (targetSocketId) socket.to(targetSocketId).emit("typing", data);
//     }
//   });

//   socket.on("disconnect", () => {
//     console.log("A user disconnected:", socket.id);
//     // remove from onlineUsers map
//     for (const [userId, sId] of onlineUsers.entries()) {
//       if (sId === socket.id) {
//         onlineUsers.delete(userId);
//         break;
//       }
//     }
//     io.emit("onlineUsers", Array.from(onlineUsers.keys()));
//   });
// });

// // Try to listen, and if the port is in use, try the next ports up to a limit.
// const startPort = Number(process.env.PORT) || 5000;
// const MAX_PORT_ATTEMPTS = 5;

// function startServer(port, attempt = 1) {
//   httpServer.listen(port, () => console.log(`Server running on port ${port}`));

//   httpServer.on("error", (err) => {
//     if (err && err.code === "EADDRINUSE") {
//       console.warn(`Port ${port} in use.`);
//       if (attempt < MAX_PORT_ATTEMPTS) {
//         const nextPort = port + 1;
//         console.log(`Trying port ${nextPort} (attempt ${attempt + 1}/${MAX_PORT_ATTEMPTS})`);
//         // remove this error listener before retrying to avoid duplicate handlers
//         httpServer.removeAllListeners("error");
//         startServer(nextPort, attempt + 1);
//       } else {
//         console.error(`Failed to bind server after ${MAX_PORT_ATTEMPTS} attempts. Exiting.`);
//         process.exit(1);
//       }
//     } else {
//       console.error("Server error:", err);
//       process.exit(1);
//     }
//   });
// }

// startServer(startPort);