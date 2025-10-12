// 示例代码

// 假设页面里有两个脚本：

// script1.js
console.log('script1 start');

setTimeout(() => {
    console.log('timeout1');
}, 0);

Promise.resolve().then(() => {
    console.log('promise1');
});

console.log('script1 end');

// script2.jsF
console.log('script2 start');

setTimeout(() => {
    console.log('timeout2');
}, 0);

Promise.resolve().then(() => {
    console.log('promise2');
});

console.log('script2 end');

// 事件循环时间线图（浏览器）
// 时间线 →
// ┌──────────────────────────────┐
// │  宏任务队列（Task Queue）     │
// └──────────────────────────────┘
//      ↓
// 【宏任务1】 script1 整体执行
// console.log('script1 start')
//    注册 timeout1（宏任务）
//    注册 promise1（微任务）
// console.log('script1 end')
//  → 宏任务1执行完后，立即执行所有微任务：

//    执行 promise1

// 【宏任务2】 script2 整体执行
// console.log('script2 start')
//    注册 timeout2（宏任务）
//    注册 promise2（微任务）
// console.log('script2 end')
//  → 宏任务2执行完后，立即执行所有微任务：

//    执行 promise2

// 【宏任务3】 timeout1
// console.log('timeout1')

// 【宏任务4】 timeout2
// console.log('timeout2')

// 输出顺序（最终结果）
// script1 start
// script1 end
// promise1
// script2 start
// script2 end
// promise2
// timeout1
// timeout2

// 🔑 关键点总结

// 每个 < script > 标签中的代码，都会被当作 一个独立的宏任务。

// 在同一个 < script > 宏任务中：

// 先执行同步代码

// 再执行所有微任务（Promise 等）

// 所有 < script > 执行完，才会进入后续的定时器宏任务。

// 多个 setTimeout 回调会 按注册顺序 进入宏任务队列。