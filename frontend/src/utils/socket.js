// src/socket.js
import { io } from "socket.io-client";

// Connect to your backend Socket.io server
const socket = io("http://localhost:3000", {
  autoConnect: false, // connect manually when needed
});

export default socket;
