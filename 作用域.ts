// 作用域就是 变量或函数在代码中的可见性范围，也就是你在什么地方能访问到

// 1.全局作用域
// 直接在最外层声明的变量、函数。

// 在浏览器里，全局变量会挂到 window 上；在 Node.js 里挂到 global。
var a = 10;
function foo() { }
console.log(window.a); // 10 (浏览器环境)


// (2) 函数作用域

// var 声明的变量是函数作用域。

// 在函数内部声明的变量，外部访问不到。

function test() {
    var x = 5;
    console.log(x); // 5
}

console.log(x); // ❌ ReferenceError

// (3) 块级作用域（ES6 引入）

// let 和 const 支持块级作用域（花括号 {} 里有效）。

{
    let y = 20;
    const z = 30;
}
console.log(y); // ❌ ReferenceError

// (4) 模块作用域（ES6 Module）

// import / export 定义的变量不会污染全局，只在当前模块中可见。

// a.js
export const num = 100;

// b.js
import { num } from './a.js';
console.log(num); // 100


// 词法作用域（Lexical Scope）

// JavaScript 使用 词法作用域（静态作用域）。
// 👉 函数的作用域在定义时决定，而不是在调用时决定。

let x = 1;
function outer() {
    let x = 2;
    function inner() {
        console.log(x);
    }
    return inner;
}

const fn = outer();
fn(); // 2 （不是1！因为 inner 定义时，外层作用域是 outer）


// 当访问变量时，JS 引擎会：

// 先在当前作用域找

// 如果找不到，就向外一层作用域查找

// 一直找到全局作用域，如果还没有 → ReferenceError

let a = 1;
function foo2() {
    let b = 2;
    function bar() {
        console.log(a, b);
    }
    bar();
}
foo2(); // 1 2


// 另外需要注意的是 变量提升 & 暂时性死区 (TDZ)
// (1) 变量提升（Hoisting）

// var 声明的变量和 function 声明会提升到作用域顶部。

console.log(a); // undefined
var a = 10;

foo1(); // ok

function foo1() { console.log("hello"); }

// (2) 暂时性死区 (TDZ)
// let / const 不会提升到可用位置，在声明前访问会报错。

console.log(b); // ❌ ReferenceError
let b = 20;

// 7. 小结（常见面试要点）

// JS 是 词法作用域（静态作用域），不是动态作用域。

// 全局、函数、块级、模块作用域。

// 作用域链决定了变量查找的顺序。

// var 有函数作用域 + 变量提升；let/const 有块作用域 + TDZ。

// 闭包本质：函数和它定义时的作用域环境绑定在一起。


if (true) {
    var m = 1;
    let y = 2;
    const z = 3;
}
console.log(m); // ?
console.log(y); // ?
console.log(z); // ?


// 函数声明会提升
foo3();  // ?
function foo3() {
    console.log("Hello");
}

// 函数表达式不会提升
bar(); // ?
var bar = function () {
    console.log("World");
};


// 作用域不看执行时 要看定义时 定义时就绑定好了 再看执行时该变量有没有赋值即可


function makeCounter() {
    let count = 0;
    return function () {
        return ++count;
    };
}
let counter1 = makeCounter();
let counter2 = makeCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter2()); // 1


function Person(name) {
    let _name = name;
    return {
        getName() {
            return _name;
        },
        setName(newName) {
            _name = newName;
        }
    };
}
const p = Person("Tom");
console.log(p.getName()); // Tom
p.setName("Jerry");
console.log(p.getName()); // Jerry

function foo4() {
    console.log(a);
}
function bar4() {
    var a = 3;
    foo4();
}
var a = 2;
bar4(); //2


