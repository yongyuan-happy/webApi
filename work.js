
// const { Worker, MessageChannel } = require('worker_threads');

const work = new Worker('./work2.js');

const channel = new MessageChannel();
channel.port1.onmessage = (event) => {
    console.log('主线程已收到 worker 消息:', event);
}

work.postMessage({ type: 'init', message: '已传递端口' }, [channel.port2]);
// channel.port1.start();

channel.port1.postMessage("test");

work.onmessage = () => {
    console.log('主线程的第一条信息');
}