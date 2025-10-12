// 1. Map 的特性

// Map 的 key 是强引用：

let map = new Map();
let obj = { name: "Tom" };

map.set(obj, "student");
obj = null; // 手动清空引用

// ❌ obj 依然不会被 GC，因为 map 里还保存着 obj 的强引用


// 结果：obj 依然存在于内存中，因为 Map 把它当作 key 引用了。

// 如果 Map 里存很多对象 → 长时间不用但又不被回收 → 内存泄漏。


// 3. WeakMap 的特性

// WeakMap 的 key 是弱引用：

let weakMap = new WeakMap();
let obj = { name: "Tom" };

weakMap.set(obj, "student");
obj = null;

// ✅ 现在 obj 会被 GC，因为 WeakMap 不阻止 GC 回收 obj


// WeakMap 的 key 必须是对象，并且不会阻止垃圾回收。

// 如果对象在其他地方没有引用了，那么即使它作为 WeakMap 的 key，它依然会被 GC 回收。

// 这就是“弱引用”的意义。