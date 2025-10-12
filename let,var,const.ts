// 1.作用域
// let 和 const 是块级作用域
// var 是函数作用域

function test() {
    if (true) {
        var a = 1;
        let b = 2;
        const c = 3;
    }
    console.log(a); // 1 ✅
    console.log(b); // ReferenceError ❌
    console.log(c); // ReferenceError ❌
}

test();

//2 变量提升（Hoisting）var声明的变量会自动提升到作用域最顶层 但是let 和 const不会

//console.log(x); // undefined ✅
var x = 10;

console.log(y); // ReferenceError ❌
let y = 20;

console.log(z); // ReferenceError ❌
const z = 30;

// 如果在函数中引用了var声明的变量 函数在赋值前变量则是undefined 在赋值之后就是变量原本的值

// 3️⃣ 是否可重新赋值

// let 和 var声明的变量可以重新赋值 const不能 且const创建变量时就要赋值
// const 不可变分两种情况 非引用则不允许改值 但是引用类型可以不可变更引用 但是可以改引用内部的值
const obj = { a: 1 };
obj.a = 2; // ✅ 可以修改属性
// obj = { b: 3 }; // ❌ 不可重新赋值

// 如果需要完全不可改 需要object.freeze 去冻结变量

// 全局对象属性

// var 在全局作用域下会成为 全局对象属性 (window / global)

// let 和 const 不会成为全局对象属性

var g1 = 1;
let g2 = 2;
const g3 = 3;

console.log(window.g1); // 1
console.log(window.g2); // undefined
console.log(window.g3); // undefined


// 5️⃣ 面试总结金句

// 作用域：var 函数作用域，let/const 块级作用域

// 变量提升：var 提升初始化为 undefined，let/const 在 TDZ

// 重新赋值/声明：

// var 可修改可重复声明

// let 可修改不可重复声明

// const 不可修改不可重复声明（引用类型对象属性可修改）

// 全局对象属性：var 会挂到 window，let/const 不会