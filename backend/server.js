const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

let documentContent = "";

io.on('connection', (socket) => {
  // Send current document to newly connected client
  socket.emit('updateContent', documentContent);

  socket.on('edit', (content) => {
    documentContent = content;
    io.emit('updateContent', documentContent);
  });

  socket.on('disconnect', () => {
    // Optional: handle disconnect
  });
});

server.listen(5000, () => console.log(`Server running on port 5000`));
