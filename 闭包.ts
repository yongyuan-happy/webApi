
// 常见的函数返回函数，返回的函数中引用了外部函数中的变量；
function outer() {
    let x = 0;
    return function () {
        return ++x;
    }
}

const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2


// 同上 也是函数中返回函数 返回函数持有外部变量
function repeat(fn, timer) {
    return function (msg: string) {
        for (let i = 0; i < timer; i++) {
            fn(msg);// 这里 fn 持有闭包
        }
    }
}

const logTwice = repeat(console.log, 2);
logTwice("Hi"); // Hi \n Hi

// 函数中包含函数 函数引用外部变量
const add = (function () {
    let count = 0;
    return function () {
        return ++count;
    };
})()

console.log(add()); // 1
console.log(add()); // 2


// 同上
const CounterModule = (function () {
    let count = 0;
    function add() {
        return ++count;
    }

    function reset() {
        count = 0;
    }

    return { add, reset }
})();

console.log(CounterModule.add());   // 1
console.log(CounterModule.add());   // 2
CounterModule.reset();
console.log(CounterModule.add());   // 1


//  函数中包含其他函数
function createTimer(name: string) {
    return function () {
        setTimeout(() => {
            console.log("Timer", name);
        }, 1000)
    }
}

const t1 = createTimer("Task1");
t1(); // 1 秒后输出 Timer: Task1

// 
function setupHandler(id: string) {
    const el = document.getElementById(id);
    let count = 0;

    el?.addEventListener('click', () => {
        count++;
        console.log(`Element ${id} clicked ${count} times`);
    })
}
setupHandler("btn");

// 
function multiply(a: number) {
    return function (b: number) {
        return a * b;
    };
}

const double = multiply(2);
console.log(double(5)); // 10


//
function currySum(a: number) {
    return function (b: number) {
        return function (c: number) {
            return a + b + c;
        };
    };
}

console.log(currySum(1)(2)(3)); // 6


function Counter() {
    let count = 0;
    return {
        inc() { count++; },
        get() { return count; }
    };
}
const c = Counter();
const b = Counter();
c.inc();
c.inc();
b.inc();
console.log(c.get()); // 2
console.log(b.get()); // 1


const fn = once(() => console.log("run"));
fn(); // run
fn(); // 不再执行

function once(fn) {
    let called = false;
    return function (...args) {
        if (!called) {
            called = true;
            fn.apply(this, args);
        }
    }
}