const express = require('express');

require('dotenv').config();
const dbconnect = require('./config/db');
const UserRoutes= require('./routes/UserRoutes');
const AdminRoutes= require('./routes/AdminRoutes');
const errorHandler = require('./middlewares/errorhandler');
const cors = require('cors');
const {Server} = require('socket.io');
const http  = require('http');


const app = express();
const server = http.createServer(app);
const io = new Server(server,{
  cors:{
    origin:"http://localhost:5173",
    methods:["GET","POST","PATCH","DELETE"]
  }
});
app.set('io',io);


dbconnect();

app.use(cors());
app.use(express.json());
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/user', UserRoutes);
app.use('/admin', (req, res, next) => {
  req.io = io; // attach io to request for admin controllers
  next();
}, AdminRoutes);

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // User joins a room with their email
  socket.on('join', (userEmail) => {
    console.log(`User joined room: ${userEmail}`);
    socket.join(userEmail);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});





app.use(errorHandler);
server.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});


module.exports = { app, server, io };