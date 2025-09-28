const WebSocket = require("ws");
const server = new WebSocket.Server({ port: 3000 });


server.on('connection', (socket) => {
    console.log('客户端已连接');

    // 3. 接收客户端消息
    socket.on('message', (message) => {
        console.log('收到消息:', message.toString());
        // 广播消息给所有客户端
        server.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(`服务器回复：${message}`);
            }
        });
    });
    
    socket.on('close', () => {
        console.log('客户端断开连接');
      });
})


console.log('WebSocket 服务器运行在 ws://localhost:3000');