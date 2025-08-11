const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const http = require('http');
const initSocket = require('./utils/webSocket')

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const corsOption = {};

app.use(cors(corsOption));
app.use(express.json());

const server = http.createServer(app);

initSocket(server);

server.listen(PORT, () => {
    console.log('Server is listening on port:', PORT);
});
