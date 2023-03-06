
const io = require('socket.io-client');
const socket = io("ws://localhost:5005", {
    autoConnect: false,
});

const SocketService = {
    socket: socket,
    socketListener: (callback) => {
        if (!socket.connected) {
            socket.connect();
            console.log("SOCKET CONNECTED!", socket)
        }
        socket.on('connect', () => {
            socket.on("getMessage", (data) => {
                callback(null,data)
            });
        });


    },

    socketMessageSend: (messagePayload) => {
        socket.emit("sendMessage", messagePayload);
    },
    socketAddUser: (user_id) => {
        socket.emit("addUser",user_id);
    },
    disconnect: () => {
        socket.disconnect();
    },

}

export default (SocketService)