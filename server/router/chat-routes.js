import express from 'express';
import { getIo } from '../services/chat-services';

const router = express.Router();

router.post('/send', (req, res) => {
    const { message } = req.body;
    const io = getIo();
    io.emit('receive_message', { message });
    res.json({ status: 'Message sent to all clients' });
});

export default router;
