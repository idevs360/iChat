const chatServices = (io, socket) => {
    socket.on('receive_message', (data) => {
        newData = data;
        console.log('data recieved on server ',data)
    });
    
    socket.on('send_message', (data) => {
        console.log('data sent by server ', data)        
        // socket.broadcast.emit('receive_message', data); sends back to everyone except self
        io.emit('receive_message', data); // send to everyone including me
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
};

module.exports = chatServices
