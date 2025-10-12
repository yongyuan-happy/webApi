// Generator 是什么？

// Generator（生成器） 是一种可以 中断和恢复执行的函数。
// 本质：一种 可以暂停执行 的函数。

// 普通函数一旦调用会从头执行到尾，而 Generator 可以在执行过程中 暂停（yield），并且 恢复（next()）。

// 语法：
// 用 function* 定义，里面用 yield 暂停执行。
function* gen() {
    yield 1;
    yield 2;
    yield 3;
}

// 返回值：
// 调用 gen() 并不会立即执行，而是返回一个 迭代器对象。
const it = gen();
console.log(it.next()); // { value: 1, done: false }
console.log(it.next()); // { value: 2, done: false }
console.log(it.next()); // { value: 3, done: false }
console.log(it.next()); // { value: undefined, done: true }

// 执行方式：
// 每次调用迭代器的 next()，函数才会从上一次 yield 暂停的地方继续运行。
// 所以 Generator 是 惰性执行 的，不调用 next() 就不会往下走。

// 可以接收数据：
// next(value) 可以把数据传回到上一个 yield 表达式。
function* gen() {
    let x = yield 1;
    console.log("接收到：", x);
    let y = yield 2;
    console.log("又接收到：", y);
}

const it = gen();
it.next();       // { value: 1, done: false }
it.next("hello"); // 打印 "接收到： hello"  { value: 2, done: false }
it.next("world"); // 打印 "又接收到： world" { value: undefined, done: true }


// 调用 Generator 函数不会立即执行，而是返回一个 迭代器对象，通过它才能逐步执行函数体。
function* foo() {
    const x = yield 1;
    console.log("x:", x);
    const y = yield 2;
    console.log("y:", y);
    return x + y;
}

const g = foo();

console.log(g.next());    // { value: 1, done: false }
console.log(g.next(100)); // "x: 100" -> { value: 2, done: false }
console.log(g.next(200)); // "y: 200" -> { value: 300, done: true }


// 🔹 yield + next 执行流程总结

// 调用 generator() → 返回迭代器，不执行函数体。

// 第一次 next() → 启动函数，执行到第一个 yield，返回 yield 值。

// 之后 next(x) → 把 x 作为上一个 yield 的返回值，继续执行到下一个 yield 或 return。

// 如果执行到 return 或结束 → done: true。

// 🔹一句话总结

// yield = 暂停点 + 向外输出一个值 + 等待下次输入

// next() = 恢复执行 + 向内输入一个值 + 返回下一个 yield 的结果