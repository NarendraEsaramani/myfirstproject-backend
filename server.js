// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
require('./db'); // Connects to MongoDB Atlas
const app = express();

app.use(express.json());

// Create HTTP server
const server = http.createServer(app);

// Setup Socket.io
const io = new Server(server, {
  cors: {
    origin: "*", // Replace with frontend URL in production
    methods: ["GET", "POST"]
  }
});

// Keep track of online users: { userId: socketId }
let onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // User registers with their ID and course room
  socket.on('register', ({ userId, courseId }) => {
    onlineUsers.set(userId, socket.id);
    socket.join(courseId); // Join course room
    io.to(courseId).emit('onlineUsers', Array.from(onlineUsers.keys()));
  });

  // Chat message within a course room
  socket.on('chatMessage', ({ senderId, courseId, message }) => {
    io.to(courseId).emit('receiveMessage', { senderId, message });
  });

  // Disconnect handler
  socket.on('disconnect', () => {
    for (let [userId, id] of onlineUsers.entries()) {
      if (id === socket.id) {
        onlineUsers.delete(userId);
      }
    }
    // Broadcast updated online users to all rooms
    io.emit('onlineUsers', Array.from(onlineUsers.keys()));
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Test route
app.get('/', (req, res) => {
  res.send('Hybrid Learning App Backend Running ✅');
});

// Start server
const PORT = 3000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
