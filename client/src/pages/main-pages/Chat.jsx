import st from '../../styles/Chat.module.css'
import Header from '../../components/chat/Header'
import MessageBody from '../../components/chat/MessageBody'
import Message from '../../components/chat/Message'
import Footer from '../../components/chat/Footer'
import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

function Chat() {
    const [msg, setMsg] = useState('');
    const [mQue, setMQue] = useState([]);
    const [socket, setSocket] = useState(null);

    const sendMessage = () => {
        if (msg.trim()) {
            const messageObj = {
                text: msg,
                sender: socket.id,
                timestamp: Date.now()
            };
            setMQue(prev => [...prev, messageObj]); // add instantly
            socket.emit('send_message', messageObj);
            setMsg('');
        }
    };

    useEffect(() => {
        const newSocket = io('http://localhost:3001', { autoConnect: true });
        setSocket(newSocket);

        newSocket.on('register', (data) => {
            console.log(`${data.id} has joined the chat room now!`);
        });

        newSocket.on('receive_message', (message) => {
            if (message.sender !== newSocket.id) {
                setMQue(prev => [...prev, message]);
            }
        });


        return () => {
            newSocket.off('register');
            newSocket.off('receive_message');
            newSocket.close();
        };
    }, []);

    return (
        <div className={st.container}>
            <Header />
            <MessageBody>
                {mQue.map((m) => {

                    console.log(socket?.id,  m.sender)
                    return <Message
                        key={m.timestamp}
                        message={m.text}
                        ownMessage={socket?.id === m.sender}
                    />
                })}
            </MessageBody>
            <Footer
                onChange={(e) => setMsg(e.target.value)}
                onEnter={(e) => e.key === 'Enter' ? sendMessage() : 'undefine'}
                msg={msg}
            />
        </div>
    );
}

export default Chat;
