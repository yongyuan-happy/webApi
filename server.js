const express = require('express');
const app = express();
const port = 3000;

// 允许跨域（仅用于测试）
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

// SSE 路由
app.get('/sse', (req, res) => {
  // 设置 SSE 所需的响应头
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  // 每隔 1 秒发送数据
  let counter = 0;
  const timer = setInterval(() => {
    counter++;
    const data = {
      time: new Date().toISOString(),
      count: counter
    };
    // 发送格式：data: <内容>\n\n
    res.write(`data: ${JSON.stringify(data)}\n\n`);

    // 模拟发送 5 次后关闭连接
    if (counter >= 5) {
      clearInterval(timer);
      res.end();
    }
  }, 1000);

  // 客户端断开连接时清理资源
  req.on('close', () => {
    clearInterval(timer);
    res.end();
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});