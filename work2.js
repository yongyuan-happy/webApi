self.onmessage = (event) => {
    if (event.data.type === 'init') {
        const port2 = event.ports[0];
        port2.onmessage = (e) => {
            console.log("work 收到主线程信息    :", e.data);
            port2.postMessage('Worker 通过 port2 回复');
        }
    }
}

self.postMessage('走你');

// Web Worker