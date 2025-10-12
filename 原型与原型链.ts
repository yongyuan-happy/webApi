// 函数的 prototype 是一个普通对象

// 普通对象默认继承自 Object.prototype 这个是规范

function Person1(name) {
    this.name = name;
}

let p1 = new Person1("Tom");


p1.__proto__ === Person1.prototype
p1.__proto__.__proto__ === Object.prototype
p1.__proto__.__proto__.__proto__ === null



Person1.__proto__ === Function.prototype
Person1.__proto__.__proto__ === Object.prototype
Person1.__proto__.__proto__.__proto__ === null


const ob = {}; // ob = new Object();

ob.__proto__ === Object.prototype;

Object.prototype.__proto__ === null; // 这个也是规定