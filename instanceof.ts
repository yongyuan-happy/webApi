// 1️⃣ instanceof 的作用

// instanceof 用来判断一个对象是否是某个构造函数的实例：

function Person() {

}

p1 = new Person();


p1 instanceof Person; // true
p1 instanceof Object; // true

// 构造函数的原型对象 在p1的原型链上

// obj instanceof Constructor 等价于：
function myInstanceof(obj, Constructor) {
    let proto = Object.getPrototypeOf(obj);// 获取 obj.__proto__
    const prototype = Constructor.prototype;

    while (proto) {
        if (proto === prototype) {
            return true; // 找到了
        }
        proto = Object.getPrototypeOf(proto)// 沿原型链向上查找
    }
    return false;
}

// 字面量不符合规定
console.log(123 instanceof Number); // false
console.log(new Number(123) instanceof Number); // true

function Person() { }
const p = new Person();
Person.prototype = {}; // 重新赋值断开
console.log(p instanceof Person); // false, 因为原型链断开


Object.prototype.toString.call(value).slice(8, -1)
// => "Array" / "Date" / "RegExp" / "Null" / "Undefined"

