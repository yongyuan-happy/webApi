const METHOD_NAME = 'm';
const symbol = Symbol();
let weirdMethods = {
    ["method with Spaces"](x) {
        return x + 1;
    },
    [METHOD_NAME](x) {
        return x + 2;
    },
    [symbol](x) {
        return x + 3;
    }
}

const arr = [1, 2, 3]
console.log(arr.length)
arr[3] = 0;
console.log(arr.length)
arr['arr'] = 5
console.log(arr.length, arr['arr'])


let letters = [...'hello world'];
let everyOther = '';
for (const [index, value] of letters.entries()) {
    if (index % 2 === 0) everyOther += value;
}

let uppercase = '';
letters.forEach(letter => uppercase += letter.toUpperCase());

for (let i = 0, len = arr.length; i < len; i++) {
    const element = array[i];
}

for (let index = arr.length - 1; index >= 0; index--) {
    const element = array[index];
}

function createMulTable(n) {
    const table = [];
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            row.push(i * j);
        }
        table.push(row);
    }
    return table;
}

const tab = createMulTable(9);
console.log(tab[3][4]);


function createMulTable(n) {
    const table = [];
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            row.push(i * j);
        }
        table.push(row);
    }
    return table;
}

// // const tab = createMulTable(9);
// // console.log(tab);


function createMulTable(n) {
    return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i + 1) * (j + 1)))
}



// // function createMulTable(n) {
// //     return new Array(n).fill().map((_, i) => {
// //         new Array(n).fill().map((_, j) => {
// //             return (i + 1) * (j + 1);
// //         })
// //     })
// // }

// // let data = [1, [2, 3]]
// // const reVale = data.forEach((v, i, d) => {
// //     if (i === 3) return;
// //     d[i] = v + 1;
// //     return 1
// // })
// // console.log(data, reVale)

// // const res = data.reduce((f, s) =>
// //     f * s)

// // console.log(res);


// // Array.prototype.reduce.bind()



// // console.log(data.slice(0, 1).flat());


// // function findAll(a, x) {
// //     let results = [],
// //         len = a.length,
// //         pos = 0;
// //     while (pos < len) {
// //         pos = a.indexOf(x, pos);
// //         if (pos === -1) break;
// //         results.push(pos);
// //         pos += 1;
// //     }
// //     return results;
// // }


// // [function findAll(a, x) {
// //     let results = [],
// //         len = a.length,
// //         pos = 0;
// //     while (pos < len) {
// //         pos = a.indexOf(x, pos);
// //         if (pos === -1) break;
// //         results.push(pos);
// //         pos += 1;
// //     }

// //     return results;
// // }]


// // console.log([1, [2, [3, [4, { a: 1 }]]]].toString());


// // function hypotenuse(a, b) {
// //     function square(x) {
// //         return x * x;
// //     }
// //     return Math.sqrt(square(a) + square(b));
// // }

// let calculator = {
//     operand1: 1,
//     operand2: 2,
//     add() {
//         this.result = this.operand1 + this.operand2;
//     }
// }

// calculator.add()
// calculator.result;

// // o['m'](x, y);

// function max(first = -Infinity, ...rest) {
//     let maxValue = first;
//     for (let n of rest) {
//         if (n > maxValue) {
//             maxValue = n
//         }
//     }
//     return maxValue;
// }

// max(1, 100, 231, 12312)


// function timed(f) {
//     return function (...args) {
//         console.log(`entering function ${f.name}`)
//         let startTime = Date.now();
//         try {
//             return f(...args);
//         }
//         finally {
//             console.log(`exiting ${f.name} after ${Date.now() - startTime} ms`)
//         }
//     }
// }

// function benchmark(n) {
//     let sum = 0;
//     for (let i = 1; i < n; i++) sum += i;
//     return sum;
// }

// timed(benchmark)(100000);

// function drawCircle({ x, y, radius, color: [r, g, b] }) {

// }


// let a = [x => x * x, 20]
// a[0](a[1])


// function factorial(n) {
//     if (Number.isInteger(n) && n > 0) {
//         if (!(n in factorial)) {
//             factorial[n] = n * factorial[n - 1];
//         }
//         return factorial[n];
//     }
//     else {
//         console.log(1)
//         return NaN;
//     }
// }

// factorial[1] = 1;
// console.log(factorial);


// // let uniqueInter = (function () {
// //     let counter = 0
// //     return function () {
// //         return counter++
// //     }
// // })()

// // console.log(uniqueInter())


// function counter() {
//     let n = 0;
//     return {
//         count: function () {
//             return n++;
//         },
//         reset: function () {
//             n = 0;
//         }
//     }
// }

// let c = counter();
// let d = counter();

// console.log(c.count(),
//     c.count(),
//     d.count(),
//     c.reset(),
//     d.count(), c.count())


// function addPrivateProperty(o, name, value, predicate) {
//     o[`get${name}`] = function () {
//         return value;
//     };
//     o[`set${name}`] = function (v) {
//         if (predicate && !predicate(v)) {
//             throw new Error();
//         } else {
//             value = v;
//         }
//     }

// }

// let o = {};
// addPrivateProperty(o, "V");
// o.setV(1);
// console.log(o.getV(), addPrivateProperty.prototype);


// let data = [1, 1, 3, 5, 5];
// let total = 0;
// for (let i = 0; i < data.length; i++) total += data[i];
// let mean = total / data.length;

// total = 0;
// for (let i = 0; i < data.length; i++) {
//     let deviation = data[i] - mean;
//     total += deviation * deviation
// }
// let stddev = Math.sqrt(total / (data.length - 1));

// const sum = (x, y) => x + y;
// const square = x => x * x;
// mean = data.reduce(sum) / data.length;
// deviations = data.map(x => x - mean);
// stddev = Math.sqrt(deviations.map(square).reduce(sum) / (data.length - 1))


// const map = function (a, ...args) {
//     return a.map(...args);
// }
// const reduce = function (a, ...args) {
//     return a.reduce(...args);
// }

// mean = reduce(data, sum) / data.length;
// deviations = map(data, x => x - mean);
// stddev = Math.sqrt(reduce(map(deviations, square), sum) / (data.length - 1));

// // function not(f) {
// //     return function (...args) {
// //         let result = f.apply(this, args);
// //         return !result;
// //     }
// // }

// // const even = x => x % 2 === 0;
// // const odd = not(even);
// data.every(odd);


// // const map = function (a, ...args) {
// //     return a.map(...args);
// // }

// function mapper(f) {
//     return a => map(a, f)
// }






// const increment = x => x + 1;
// const incrementAll = mapper(increment);
// incrementAll([1, 2, 3])


// // function compose(f, g) {
// //     return function (...args) {
// //         return f.call(this, g.apply(this, args))
// //     }
// // }



// function partialRight(f, ...outerArgs) {
//     return function (...innerArgs) {
//         let args = [...innerArgs, ...outerArgs]
//         return f.apply(this, args);

//     }
// }

// function partial(f, ...outerArgs) {
//     return function (...innerArgs) {
//         let args = [...outerArgs];
//         let innerIndex = 0;
//         for (let i = 0; i < args.length; i++) {
//             if (args[i] === undefined) {
//                 args[i] = innerArgs[innerIndex++];
//             }
//         }
//         args.push(...innerArgs.slice(innerIndex));
//         return f.apply(this, args);
//     }
// }

// function partialLeft(f, ...outerArgs) {
//     return function (...innerArgs) {
//         let args = [...outerArgs, ...innerArgs];
//         return f.apply(this, args);
//     }
// }

// function compose(f, g) {
//     return function (...args) {
//         return f.call(this, g.apply(this, args))
//     }
// }
// const even = x => x % 2 === 0;

// const not = partialLeft(compose, x => !x);
// const odd = not(even)
// const isNumber = not(isNaN);

// odd(3) && isNumber(2)


// const product = (x, y) => x * y;
// const neg = partial(product, -1);
// const sqrt = partial(Math.pow, undefined, .5);
// const reciprocal = partial(Math.pow, undefined, neg(1));

// // let data = [1, 1, 3, 5, 5];
// // let mean = product(reduce(data, sum), reciprocal(data.length));
// // let stddev = sqrt(product(reduce(map(data, compose(square, partial(sum, neg(mean)))), sum), reciprocal(sum(data.length, neg(1)))))

// function memoize(f) {
//     const cache = new Map();
//     return function (...args) {
//         let key = args.length + args.join("+");
//         if (cache.has(key)) {
//             return cache.get(key);
//         } else {
//             let result = f.apply(this, args);
//             cache.set(key, result);
//             return result;
//         }
//     }
// }

// function memoize(f) {
//     const cache = new Map();
//     return function (...args) {
//         let key = args.length + args.join("+");
//         if (cache.has(key)) {
//             return cache.get(key)
//         } else {
//             let result = f.apply(this, args);

//         }
//         cache.set(key, result);
//         return result;
//     }
// }




// let r = range(1, 3)



// // Range.prototype = {
// //     includes: function (v) {
// //         return v >= this.from && v <= this.to;
// //     },

// //     toString: function () {
// //         return "(" + this.from + "..." + this.to + ")"
// //     },

// //     [Symbol.iterator]: function* () {
// //         for (let x = Math.ceil(this.from); x <= this.to; x++) yield x;
// //     }
// // }

// // function Range(from, to) {
// //     // let this = Object.create(range.prototype);
// //     this.from = from;
// //     this.to = to;

// //     // return this
// // }

// Range.prototype.includes = function (v) {
//     return v >= this.from && v <= this.to;
// }

// Range.prototype.toString = function () {
//     return "(" + this.from + "..." + this.to + ")"
// }

// let n = new Range(1, 3);


// class Range {

//     constructor(from, to) {
//         this.from = from;
//         this.to = to;
//     }

//     includes(v) {
//         return v >= this.from && v <= this.to;
//     }
//     toString() {
//         return "(" + this.from + "..." + this.to + ")"
//     }
//     *[Symbol.iterator]() {
//         for (let x = Math.ceil(this.from); x <= this.to; x++) yield x;
//     }
// }

// class RRange {
//     constructor(from, to) {
//         this.from = from;
//         this.to = to;
//     }

//     [Symbol.iterator]() {
//         let next = Math.ceil(this.from);
//         let last = this.to;
//         return {
//             // 这个next() 方法是迭代器对象的标识，换句话说有next方法就是迭代器对象。它必须返回一个迭代器结果对象
//             next() {
//                 return (next <= last) ? { value: next++ } : { done: true }
//             },
//             // 为了方便起见，让迭代器本事也可迭代
//             [Symbol.iterator]() {
//                 return this;
//             }
//         }
//     }
// }

// // 返回一个可迭代对象，迭代的结果是对传入的可迭代对象的每个值应用f()的结果
// function map(iterable, f) {
//     let iterator = iterable[Symbol.iterator]();
//     return {
//         [Symbol.iterator]() {
//             return this;
//         },
//         next() {
//             let v = iterator.next();
//             if (v.done) {
//                 return v;
//             } else {
//                 return { value: f(v.value) }
//             }
//         }
//     }
// }


// var Range = function () {
//     function Range(from, to) {
//         _classCallCheck(this, Range);
//         this.from = from;
//         this.to = to;
//     }
//     return _createClass(Range, [{
//         key: "includes",
//         value: function includes(v) {
//             return v >= this.from && v <= this.to;
//         }
//     }]);
// }();


// function _createClass(e, r, t) {
//     return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
// }

// /**
//  * 这个Complex类的实例代表复数
//  * 复数是一个实属和一个虚数之和
//  * 而虚数i 是-1的平方根
//  */

// class Complex {
//     #r = 0;
//     #i = 0;

//     constructor(real, imaginary) {
//         this.r = real;
//         this.i = imaginary;
//     }

//     plus(that) {
//         return new Complex(this.r + that.r, this.i + that.i);
//     }

//     times(that) {
//         return new Complex(this.r * that.r - this.i * that.i, this.r * that.i + this.i * that.r);
//     }

//     static sum(c, d) { return c.plus(d) }
//     static product(c, d) { return c.times(d) }

//     get real() {
//         return this.r;
//     }

//     get imaginary() {
//         return this.i;
//     }

//     get magnitude() {
//         return Math.hypot(this.r, this.i);
//     }

//     toString() {
//         return `{${this.r},${this.i}}`;
//     }

//     equals(that) {
//         return that instanceof Complex && this.r === that.r && this.i === that.i;
//     }

//     static ZERO = new Complex(0, 0);
// }

// let m = new Complex(2, 3);
// let v = new Complex(m.i, m.r);
// m.plus(v).toString();
// m.magnitude
// Complex.product(m, v);
// Complex.ZERO.toString();


// function range(from, to) {
//     let r = Object.create(range.methods);
//     r.from = from;
//     r.to = to;
//     return r;
// }

// range.methods = {
//     includes(v) {
//         return v >= this.from && v <= this.to;
//     },


//     toString() {
//         return "(" + this.from + "..." + this.to + ")"
//     },

//     *[Symbol.iterator]() {
//         for (let x = Math.ceil(this.from); x <= this.to; x++) yield x;
//     }
// }

// function Range(from, to) {
//     // let this = Object.create(range.prototype);
//     this.from = from;
//     this.to = to;

//     // return this
// }

// Range.prototype.includes = function (v) {
//     return v >= this.from && v <= this.to;
// }

// Range.prototype.toString = function () {
//     return "(" + this.from + "..." + this.to + ")"
// }

// function Span(start, span) {
//     if (span >= 0) {
//         this.f = start;
//         this.t = start + span;
//     } else {
//         this.t = start;
//         this.f = start + span;
//     }
// }

// Span.prototype = Object.create(Range.prototype);
// Span.prototype.constructor = Span;
// Span.prototype.toString = function () {
//     return `(${this.from}...+${this.to - this.from})`;
// }

// class Parent {
//     constructor() {
//         console.log("Parent 构造函数中的 this:", this); // this 此时是 Child 的实例
//         this.parentProp = "父类属性";
//         console.log("Parent 构造函数中的 this:", this); // this 此时是 Child 的实例
//     }
// }

// class Child extends Parent {
//     constructor() {
//         super(); // 此时 this 已经由 Parent 构造函数初始化
//         console.log("Child 构造函数中的 this:", this); // this 已包含 parentProp
//         this.childProp = "子类属性";
//         console.log("Child 构造函数中的 this:", this); // this 已包含 parentProp
//     }
// }

// new Child();
// // 输出顺序：
// // "Parent 构造函数中的 this: Child {}"
// // "Child 构造函数中的 this: Child { parentProp: '父类属性' }"

// class Parent {
//     constructor() {
//         console.log("Parent 构造函数中的 this:", this); // this 此时是 Child 的实例 空对象{}
//         this.parentProp = "父类属性";
//         console.log("Parent 构造函数中的 this:", this); // this 此时是 Child 的实例，已包含 parentProp
//     }
// }

// class Child extends Parent {
//     constructor() {
//         super(); // 此时 this 已经由 Parent 构造函数初始化
//         console.log("Child 构造函数中的 this:", this); // this 此时是 Child 的实例 ,this 已包含 parentProp
//         this.childProp = "子类属性";
//         console.log("Child 构造函数中的 this:", this); //this 此时是 Child 的实例 , this 已包含 parentProp，childProp
//     }
// }

// new Child();


// class TypeMap extends Map {
//     constructor(keyType, valueType, entries) {
//         if (entries && entries.length !== 0) {
//             for (const [k, v] of entries) {
//                 if (typeof k !== keyType || typeof v !== valueType) {
//                     throw new Error('......');
//                 }
//             }
//         }
//         super(entries);
//         this.keyType = keyType;
//         this.valueType = valueType;
//     }

//     set(k, v) {
//         if (this.keyType && typeof k !== this.keyType) {
//             throw new Error('......');
//         }
//         if (this.valueType && typeof v !== this.valueType) {
//             throw new Error('......');
//         }
//         return super.set(k, v);
//     }
// }

// class Histogram {

//     map = new Map();

//     count(key) {
//         this.map.get(key) || 0;
//     }

//     has(key) {
//         this.map.has(key);
//     }

//     get size() {
//         return this.map.size;
//     }

//     add(key) {
//         this.map.set(key, this.count(key) + 1);
//     }

//     delete(key) {
//         if (this.count(key) === 1) {
//             this.map.delete(key);
//         } else if (this.count(key) > 1) {
//             this.map.set(key, this.count(key) - 1)
//         }
//     }

//     [Symbol.iterator]() {
//         return this.map.keys();
//     }

//     keys() {
//         return this.map.keys();
//     }
// }

// class AbstractSet {
//     // 抛出错误，强制子类必须定义这个方法的可用版本
//     has(x) {
//         throw new Error('Abstract method');
//     }
// }


// class NotSet extends AbstractSet {
//     constructor(set) {
//         super(set);
//         this.set = set;
//     }

//     // 实现继承的抽象方法
//     has(x) {
//         return !this.set.has(x);
//     }

//     // 同时覆盖Object的方法
//     toString() {
//         return '....'
//     }
// }

// class RangeSet {
//     constructor(from, to) {
//         super();
//         this.from = from;
//         this.to = to;
//     }

//     has(x) {
//         return x >= this.from && x <= this.to;
//     }

//     toString() {
//         return '.....'
//     }
// }

// class AbstractEnumerableSet extends AbstractSet {
//     get size() {
//         throw new Error('....');
//     }
//     [Symbol.iterator]() {
//         throw new Error('.....');
//     }
//     isEmpty() {
//         return this.size === 0;
//     }
//     toString() {
//         return '.....'
//     }
//     equals(set) {
//         if (!(set instanceof AbstractEnumerableSet)) return false;
//         if (this.size !== set.size) return false;

//         for (let element of this) {
//             if (!set.has(element)) return false;
//         }
//         return true;
//     }
// }


// let s = new Set();
// let s1 = new Set([1, 2, 3, 4]);
// let s2 = new Set('12133123');

// s.size;
// s.add(1);
// s.add(true);
// s.add([1, 2, 3]);
// s.delete(1);
// s.delete(true);
// s.delete('test');
// s.delete([1, 2, 3]);
// s.clear();


// console.log(s2.entries());
// console.log(s2.keys());
// console.log(...s2);
// console.log(s2);
// s2.forEach(m => console.log(m));


// console.log(...s2.entries());


// let m = new Map();
// // let copy = new Map(n);
// o = { x: 1, y: 2 }
// let p = new Map(Object.entries(o));



let s4 = new Set([1, 2]);
console.log(...s4);
console.log(s4.keys());
console.log(s4.values());
console.log(s4.entries());

let n = new Map([['one', 1], ['tow', 2]]);
console.log(...n);
console.log(n.keys());
console.log(n.values());
console.log(n.entries());


Object.defineProperty(Object, "assignDescriptors", {
    writable: true,
    enumerable: false,
    configurable: true,
    value: function (target, ...sources) {
        for (const source of sources) {
            for (const name of Object.getOwnPropertyNames(source)) {
                let desc = Object.getOwnPropertyDescriptor(source, name);
                Object.defineProperty(target, name, desc);
            }
            for (const symbol of Object.getOwnPropertySymbols(source)) {
                let desc = Object.getOwnPropertyDescriptor(source, symbol);
                Object.defineProperty(target, symbol, desc);
            }
        }
        return target;
    }
})



console.log(Object.getPrototypeOf(() => { }));




function loggingProxy(o, objname) {
    const handlers = {
        get(target, property, receiver) {
            console.log(`Handler get(${objname},${property.toString()})`);

            // 使用反射API获取属性值
            let value = Reflect.get(target, property, receiver);

            // 如果属性是目标的自有属性，而且值为对象或函数，则返回这个值的代理
            if (Reflect.ownKeys(target).includes(property) && (typeof value === 'object' || typeof value === 'function')) {
                return loggingProxy(value, `${objname}.${property.toString()}`)
            }

            return value;
        },
        set(target, prop, value, receiver) {
            console.log(`Handler set${objname},${prop.toString()},${value}`);
            return Reflect.set(target, prop, value, receiver);
        },
        apply(target, receiver, args) {
            console.log(`Handler ${objname}(${args})`)
        },
        construct(target, args, receiver) {
            console.log(`Handler ${objname}(${args})`);
            return Reflect.construct(target, args, receiver);
        }
    };
    Reflect.ownKeys(Reflect).forEach(handlerName => {
        if (!(handlerName in handlers)) {
            handlers[handlerName] = function (target, ...args) {
                console.log(`Handler ${handlerName}(${objname},${args})`);
                return Reflect[handlerName](target, ...args);
            }
        }
    });

    return new Proxy(o, handlers);
}



let validator = {
    set(obj, prop, value) {
        if (prop === 'age') {
            if (!Number.isInteger(value)) {
                throw new Error('');
            }
            if (prop > 300) {
                throw new Error('');
            }
        }
        console.log(obj);

        obj[prop] = value;

        return true;
    }
}

let obj = { biaozi: 1 };

let person = new Proxy(obj, validator);

person.age = 100;

console.log(person.age);



let products = new Proxy(
    [
        { name: "Firefox", type: "browser" },
        { name: "SeaMonkey", type: 'browser' },
        { name: 'Thunderbird', type: "mailer" }
    ],
    {
        get(obj, prop) {
            if (prop in obj) {
                return obj[prop];
            }

            if (prop === 'number') {
                return obj.length;
            }

            let types = {};

            for (const product of obj) {
                if (prop === product.name) {
                    return product;
                }

                if (!types[product.type]) {
                    types[product.type] = [product];
                } else {
                    types[product.type].push(product);
                }
            }

            if (prop === "types") {
                return Object.keys(types);
            }

            if (prop in types) {
                return types[prop];
            }
        }
    }
)


console.log(products.Firefox);
console.log(products.browser);


// 响应式数据监听
function reactive(obj) {
    return new Proxy(obj, {
        set(target, key, value) {
            const oldValue = target[key]
            target[key] = value
            if (oldValue !== value) {
                console.log(`属性 ${key} 变化触发更新`)
                // 触发视图更新（如虚拟DOM diff）
            }
            return true
        }
    })
}

const data = reactive({ count: 0 })
data.count = 1 // 输出 "属性 count 变化触发更新"


// 请求方法代理
// const apiProxy = new Proxy(fetch, {
//     apply(target, thisArg, args) {
//         const [url, options] = args;
//         // 统一添加认证头
//         options.headers = {
//             ...options.headers,
//             Authorization: 'Bearer xxx'
//         }
//         // 超时控制
//         return Promise.race([
//             target(url, options),
//             new Promise((_, reject) =>
//                 setTimeout(() => reject(new Error('Timeout')), 5000)
//             )
//         ])
//     }
// })

// // 使用代理后的fetch
// apiProxy('/api/data').then();



// const apiProxy = new Proxy(fetch, {
//     apply(target, thisArg, args) {
//         return Promise.race([
//             target(args),
//             new Promise((_, reject) => {
//                 setTimeout(() => {
//                     reject(new Error(''))
//                 }, 5000)
//             })
//         ])
//     }
// })

function extend(sup, base) {
    let descriptor = Object.getOwnPropertyDescriptor(base.prototype, "constructor");
    console.log(descriptor);
    base.prototype = Object.create(sup.prototype);
    let handler = {
        construct(target, args) {
            let obj = Object.create(base.prototype);
            this.apply(target, obj, args);
            return obj;
        },
        apply(target, that, args) {
            sup.apply(that, args);
            base.apply(that, args);
        }
    }

    let proxy = new Proxy(base, handler);
    descriptor.value = proxy;
    Object.defineProperty(base.prototype, "constructor", descriptor);
    return proxy;
}


var Person = function (name) {
    this.name = name;
};

var Boy = extend(Person, function (name, age) {
    this.age = age;
});

Boy.prototype.sex = "M";
var Peter = new Boy("Peter", 13);
console.log(Peter.sex); // "M"
console.log(Peter.name); // "Peter"
console.log(Peter.age); // 13


// let data = [10, 20];
let methods = { square: x => x * x };


let proxyData = loggingProxy(data, 'datap0')


// let a = setInterval(checkForUpdates, 1000)
// clearInterval(a);


// new Promise(resolve => {
//     console.log(2);
//     resolve(2);
// }).then((data) => 4);



var minWindow = function (s, t) {
    const tArray = t.split('');
    const freObj = {};
    let ans = '';

    for (let v of tArray) {
        if (freObj[v]) {
            freObj[v] = freObj[v] + 1;
        } else {
            freObj[v] = 0;
        }
    }

    const sArray = s.split('');
    let i = 0, j = 0;
    while (j < sArray.length) {
        if (freObj[sArray[j]]) {
            freObj[sArray[j]] = freObj[sArray[j]] - 1;
        }
        const fre = freObj.values();
        if (fre.find((v) => v > 0)) {
            j++;
            continue;
        } else {
            if (freObj[sArray[i]]) {
                freObj[sArray[i]] = freObj[sArray[i]] + 1;
            }
            ans = ans.length > j - i + 1 ? ans : s.subString(i, j + 1);
            i++;
        }
    }

    return ans;
};