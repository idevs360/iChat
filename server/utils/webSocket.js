const { Server } = require("socket.io");
const chatServices  = require("../services/chat-services");

function initSocket(server) {
    const io = new Server(server, {
        cors: {
            origin: 'http://localhost:5173',
        }
    });

    io.on('connection', (socket) => {
        console.log(`New User ${socket.id} Joined the chat room`);
        chatServices(io, socket)
    });
}

module.exports = initSocket