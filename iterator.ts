// 在 ES6 规范里：

// 1. 迭代器协议 (Iterator Protocol)

// 一个对象只要实现了 next() 方法，且该方法返回一个形如：

// { value: Any, done: Boolean }

// 的对象，那么它就是一个 迭代器对象 (Iterator)。

// value：当前迭代的值

// done：布尔值，表示是否迭代完成

// 👉 所以光有 next() 就能称作迭代器，不需要额外的属性。


// 仅实现迭代器协议（Iterator）
const myIterator = {
    next() {
        return { value: 1, done: false };
    }
};

// 结论：迭代器是“拿结果的工具”。


// 可迭代对象 和 迭代器对象不是一回事
// 可迭代对象必须实现可迭代协议 (Iterable Protocol)
// obj[Symbol.iterator]() // 必须返回一个迭代器对象 这是他两唯一关联的地方

const iterable = {
    [Symbol.iterator]() {
        let i = 0;
        return {
            next() {
                if (i < 3) {
                    return { value: i++, done: false };
                } else {
                    return { value: undefined, done: true };
                }
            }
        };
    }
};

for (const x of iterable) {
    console.log(x); // 0, 1, 2
}

// 结论：可迭代对象是“能被迭代的容器”，迭代器是“取值的机制”。


// 📌 三、关系

// 迭代器是“执行工具”：必须有.next() 方法。

// 可迭代对象是“数据容器”：必须有[Symbol.iterator]，能生成迭代器。

// for...of、展开运算符、解构赋值 等语法，要求数据是 可迭代对象。

let arr = [10, 20, 30];

// 数组是可迭代对象
let it = arr[Symbol.iterator](); // 迭代器
console.log(it.next()); // { value: 10, done: false }
console.log(it.next()); // { value: 20, done: false }
console.log(it.next()); // { value: 30, done: false }
console.log(it.next()); // { value: undefined, done: true }

// ✅ 一句话记忆：

// 迭代器是一个“有 next() 的对象”，负责产出数据。

// 可迭代对象是一个“有 [Symbol.iterator] 的对象”，能生成迭代器。



function makeGenLike() {
    let state = 0;
    let finished = false;

    return {
        next(arg) {
            if (finished) return { value: undefined, done: true };

            // 简单的状态机示例，等价于上面 gen() 的 yield 逻辑
            if (state === 0) {
                state = 1;
                return { value: 1, done: false };
            }
            if (state === 1) {
                state = 2;
                return { value: 2, done: false };
            }
            // return
            finished = true;
            return { value: 3, done: true };
        },

        throw(err) {
            // 真实生成器会把异常注入到执行上下文；这里简单抛出
            throw err;
        },

        return(value) {
            finished = true;
            return { value: value, done: true };
        },

        [Symbol.iterator]() {
            // 关键点：返回自身，使对象同时是 iterable 和 iterator
            return this;
        }
    };
}

const gLike = makeGenLike();
console.log(gLike[Symbol.iterator]() === gLike); // true


function Person(name) {
    this.name = name;
    this.age = 18;
    this.sayName = function() {
        console.log(this.name);
    }
}
// 第二步 创建实例
var person = new Person('person')